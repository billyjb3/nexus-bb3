import { useState, useEffect } from 'react';
import {
  vaultDatabase,
  vaultService,
} from '../services';
import {
  vaultEntryConfig,
} from '../config';

export function useVaultState() {
  const [vaultsLoading, setVaultsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vaultList, setVaultList] = useState({});
  const [selectedVault, setSelectedVault] = useState(null);
  const [vaultEntries, setVaultEntries] = useState({});
  const [vaultMode, setVaultMode] = useState(null); // create, locked, unlocked
  const [entryMode, setEntryMode] = useState(null); // blank, new, edit, view
  const [entryError, setEntryError] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [newEntries, setNewEntries] = useState({});
  const [controllerLoading, setControllerLoading] = useState(false);
  const [controllerError, setControllerError] = useState(null);

  useEffect(() => {
    const removeVaultEntriesListener = vaultService.addEntriesListener((res) => {
      console.log('entries listener triggered');
      const { vaultEntries } = res;
      setVaultEntries(vaultEntries);
    });

    const removeVaultListListener = vaultDatabase.addVaultListListener((res) => {
      console.log('vaults listener triggered');
      const { vaultList, error } = res;
      if (error) setError(error);
      else setVaultList(vaultList);
      setVaultsLoading(false);
    });

    return () => {
      removeVaultListListener();
      removeVaultEntriesListener();
    };
  }, []);

  useEffect(() => {
    if (!vaultsLoading && !error && !vaultMode) {
      if (Object.keys(vaultList).length) setVaultMode('locked');
      else setVaultMode('create');
    }
  }, [vaultsLoading, vaultList, vaultEntries, error]);

  useEffect(() => {
    if (vaultMode && !entryMode) {
      setEntryMode(vaultMode === 'create' ? 'new' : 'blank');
    }
  }, [vaultMode]);

  useEffect(() => {
    if (entryMode === 'edit') fillEntry();
  }, [entryMode]);

  const clearEntryInputs = () => {
    vaultEntryConfig.forEach(({ id }) => {
      const element = document.getElementById(id);
      element.value = '';
    });
  };

  const extractEntry = () => {
    const entry = {};
    let currentError = null;
    vaultEntryConfig.forEach(({ id, key, isRequired }) => {
      const value = document.getElementById(id).value;
      if (isRequired && !value) currentError = 'must fill out required values';
      entry[key] = value;
    });
    return { entry, currentError };
  }

  const fillEntry = () => {
    const entry = vaultMode === 'create'
      ? newEntries[selectedEntry]
      : vaultEntries[selectedEntry];
    vaultEntryConfig.forEach(({ id, key }) => {
      document.getElementById(id).value = entry[key] || '';
    });
  };

  const onStartNewEntry = () => {
    setSelectedEntry(null);
    setEntryMode('new');
  };

  const onNewEntry = () => {
    setEntryError(null);

    if (vaultMode === 'create') {
      const { entry, currentError } = extractEntry();
      if (!currentError) {
        setNewEntries({
          ...newEntries,
          [window.crypto.randomUUID()]: entry,
        });
        clearEntryInputs();
      } else {
        setEntryError(currentError);
      }
    }
  };

  const onEntryClick = (e) => {
    const entryId = e.target.closest('tr').id;
    setSelectedEntry(entryId);
    setEntryMode('view');
  };

  const onDeleteEntry = () => {
    if (vaultMode === 'create') {
      const {
        [selectedEntry]: removing,
        ...updatedEntries
      } = newEntries;
      setNewEntries(updatedEntries);
      setSelectedEntry(null);
      setEntryMode('new');
    }
  }

  const onEditEntry = () => {
    if (vaultMode === 'create') {
      const { entry, currentError } = extractEntry();
      if (!currentError) {
        setNewEntries({
          ...newEntries,
          [selectedEntry]: entry,
        });
        setEntryMode('new');
        setSelectedEntry(null);
      } else {
        setEntryError(currentError);
      }
    }
  };

  const onCreateVault = () => {
    setControllerError(null);
    const encoder = new TextEncoder();
    const vaultName = document.getElementById('vaultNameInput').value;
    const pass = encoder.encode(document.getElementById('vaultPasswordInput').value);
    if (!vaultName || !pass.length) {
      setControllerError('Vault name and password are required.');
    } else if (!Object.keys(newEntries).length) {
      setControllerError('Vault must be created with at least one entry.');
    } else {
      setControllerLoading(true);
      const data = encoder.encode(JSON.stringify({
        vaultName,
        entries: newEntries, // TODO: add timestamps to entries? not sure what would be needed for but could be nice addition for UI
      }));
      vaultService.createVault(vaultName, pass, data)
        .then(() => {
          setVaultMode('unlocked');
          setEntryMode('blank');
        })
        .catch((err) => {
          setControllerError(err);
        })
        .finally(() => {
          setControllerLoading(false);
        });
    }
  };

  return {
    isLoading: vaultsLoading,
    error,
    vaultList,
    selectedVault,
    vaultEntries: (vaultMode === 'create' ? newEntries : vaultEntries) || [],
    vaultMode,
    setVaultMode,
    entryMode,
    setEntryMode,
    selectedEntry,
    setSelectedEntry,
    onStartNewEntry,
    onNewEntry,
    onEntryClick,
    onDeleteEntry,
    onEditEntry,
    onCreateVault,
  };
}
