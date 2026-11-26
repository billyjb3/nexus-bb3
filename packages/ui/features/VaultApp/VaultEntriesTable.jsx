import React from 'react';

const VaultEntriesTable = (props) => {
  const {
    vaultState,
    className = '',
  } = props;
  const {
    vaultEntries,
    onEntryClick
  } = vaultState;

  return (
    <div className={`${className}`}>
      <div className="text-align-center heading-5 pad-3-b">Entries</div>
      <table className="vaultTable width-full display-inline-block border-1 color-border-primary">
        <thead className="">
          <tr className="">
            <th className="color-bg-section pad-1 border-b-1 color-border-primary position-sticky-t">Name</th>
            <th className="color-bg-section pad-1 border-b-1 color-border-primary position-sticky-t">Type</th>
          </tr>
        </thead>
        <tbody className="color-bg-surface">
        {Object.entries(vaultEntries).map(([entryId, entry]) => (
          <tr onClick={onEntryClick} id={entryId}>
            <td>{entry.entryName}</td>
            <td>{entry.entryType || 'default'}</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
};

export default VaultEntriesTable;
