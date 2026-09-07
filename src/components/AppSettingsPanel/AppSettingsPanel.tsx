import React from 'react';
import { useAppSettings } from '../../context/AppSettings';

const SunIcon = () => (
  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <circle cx='12' cy='12' r='4' />
    <path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' />
  </svg>
);

const MoonIcon = () => (
  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
    <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
  </svg>
);

export default function AppSettingsPanel() {
  const { theme, toggleTheme, updateFontSize } = useAppSettings();

  return (
    <div className='settings-panel'>
      <div className='theme-btn' onClick={toggleTheme}>
        {theme === 'dark' ? (
          <>
            <SunIcon /> Светлая тема
          </>
        ) : (
          <>
            <MoonIcon /> Тёмная тема
          </>
        )}
      </div>

      <div className='settings-group'>
        Приложение:
        <button onClick={() => updateFontSize('base', 'down')}>-A</button>
        <button onClick={() => updateFontSize('base', 'up')}>+A</button>
      </div>

      <div className='settings-group'>
        Правила:
        <button onClick={() => updateFontSize('rules', 'down')}>-A</button>
        <button onClick={() => updateFontSize('rules', 'up')}>+A</button>
      </div>
    </div>
  );
}
