import Link from 'next/link';
import { getCategories } from '@/lib/api';
import css from './SidebarNotes.module.css'

const NotesSidebar = async () => {
  const categories = await getCategories();

  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/all`} className={css.menuLink}>All notes</Link>
      </li>
      {categories.map((category) => (
        <li key={category.id}>
          <Link href={`/notes/filter/${category.name}`} className={css.menuLink}>{category.name}</Link>
        </li>
      ))}
    </ul>
  );
};

export default NotesSidebar;
