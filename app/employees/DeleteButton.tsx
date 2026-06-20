'use client';

import { deleteEmployee } from './actions';

type Props = {
  id: number;
  name: string;
};

export default function DeleteButton({ id, name }: Props) {
  const handleDelete = async () => {
    if (confirm(`Hapus karyawan "${name}"?`)) {
      const res = await deleteEmployee(id);
      if (res && res.error) {
        alert(res.error);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
    >
      Hapus
    </button>
  );
}
