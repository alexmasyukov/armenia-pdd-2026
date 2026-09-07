import { AppSettings } from '../../types.d';

export type ThemeName = AppSettings['theme'];

export const THEME_CLASSES: Record<ThemeName, string> = {
  light: 'light-theme',
  dark: 'dark-theme',
};

export const changeThemeBodyClass = (theme: ThemeName) => {
  const body = document.body;
  body.classList.remove(...Object.values(THEME_CLASSES));
  body.classList.add(THEME_CLASSES[theme]);
};
