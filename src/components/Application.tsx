import React, { Suspense, useLayoutEffect, useState } from 'react';
import '../theme/grid/bootstrap-reboot.min.css';
import '../theme/grid/bootstrap-grid.min.css';
import { MDXProvider } from '@mdx-js/react';
import type { MDXComponents } from 'mdx/types.js';
import { ThemeProvider } from 'styled-components';
import { dark, light, Theme } from './../theme/theme';
import H1 from './MDXComponents/H1';
import AppSettingsPanel from './AppSettingsPanel/AppSettingsPanel';
import NumericSummary from './NumericSummary/NumericSummary';
import Konspekt from './Konspekt/Konspekt';
import { Page } from '../pages/pages';
import { PageProvider } from '../context/PageContext';
import { AppSettingsProvider, UpdateFortSizeFunc } from '../context/AppSettings';
import { AppSettingsStore } from '../services/AppSettingsStore';
import { changeThemeBodyClass } from '../services/themeUtils';
// import { GlobalStyles } from '../theme/globalStyles';
import { AppSettings } from '../../types.d';
import './Application.scss';
import { ReferenceProvider } from '../context/ReferenceContext';

const RoadMarkingsPage = React.lazy(() => import('../pages/RoadMarkingsPage/RoadMarkingsPage'));
const RoadSignsPage = React.lazy(() => import('../pages/RoadSignsPage/RoadSignsPage'));

const Post1 = React.lazy(() => import('../content/post1.mdx'));
const Post2 = React.lazy(() => import('../content/post2.mdx'));
const Post3 = React.lazy(() => import('../content/post3.mdx'));
const Post4 = React.lazy(() => import('../content/post4.mdx'));
const Post5 = React.lazy(() => import('../content/post5.mdx'));
const Post6 = React.lazy(() => import('../content/post6.mdx'));
const Post7 = React.lazy(() => import('../content/post7.mdx'));
const Post8 = React.lazy(() => import('../content/post8.mdx'));
const Post9 = React.lazy(() => import('../content/post9.mdx'));
const Post10 = React.lazy(() => import('../content/post10.mdx'));
const Post11 = React.lazy(() => import('../content/post11.mdx'));
const Post12 = React.lazy(() => import('../content/post12.mdx'));
const Post13 = React.lazy(() => import('../content/post13.mdx'));
const Post14 = React.lazy(() => import('../content/post14.mdx'));
const Post15 = React.lazy(() => import('../content/post15.mdx'));
const Post16 = React.lazy(() => import('../content/post16.mdx'));
const Post17 = React.lazy(() => import('../content/post17.mdx'));
const Post18 = React.lazy(() => import('../content/post18.mdx'));
const Post19 = React.lazy(() => import('../content/post19.mdx'));
const Post20 = React.lazy(() => import('../content/post20.mdx'));
const Post21 = React.lazy(() => import('../content/post21.mdx'));
const Post22 = React.lazy(() => import('../content/post22.mdx'));
const Post23 = React.lazy(() => import('../content/post23.mdx'));

// import { icons } from './Icons';

const LoadingPost = () => {
  return <div />;
};

const components: MDXComponents = {
  h1: H1,
  strong: (props) => <strong {...props} />, //style={{ color: '#eee' }}
  em: (props) => <em {...props} />,
};

const Application: React.FC = () => {
  const [styledTheme, setStyledTheme] = useState(dark);
  const [activePage, setActivePage] = useState<Page>(Page.TrafficRules);

  /**
   * Restore theme and font size from storage on mount
   */
  useLayoutEffect(() => {
    const fontSize = AppSettingsStore.getFontSize();
    const themeName = AppSettingsStore.getTheme();
    const theme = themeName === 'light' ? light : dark;

    changeThemeBodyClass(themeName);

    setStyledTheme({
      ...theme,
      fontSize,
    });
  }, []);

  const updateFontSize: UpdateFortSizeFunc = (key = 'base', direction) => {
    const currentFontSize = Number(styledTheme.fontSize?.[key].replace('px', ''));
    const updatedFontSize = direction === 'up' ? `${currentFontSize + 1}px` : `${currentFontSize - 1}px`;

    AppSettingsStore.setFontSize({ [key]: updatedFontSize });

    setStyledTheme({
      ...styledTheme,
      fontSize: {
        ...styledTheme.fontSize,
        [key]: updatedFontSize,
      },
    });
  };

  const setTheme = (themeName: AppSettings['theme']) => {
    const fontSize = AppSettingsStore.getFontSize();
    const theme = themeName === 'light' ? light : dark;

    const updatedTheme: Theme = {
      ...theme,
      fontSize,
    };

    AppSettingsStore.setTheme(themeName);
    changeThemeBodyClass(themeName);
    setStyledTheme(updatedTheme);
  };

  const toggleTheme = () => {
    setTheme(styledTheme.name === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeProvider theme={styledTheme}>
      {/* <GlobalStyles /> */}
      <AppSettingsProvider {...{ theme: styledTheme.name, updateFontSize, setTheme, toggleTheme }}>
        <AppSettingsPanel />

        <PageProvider activePage={activePage} setActivePage={setActivePage}>
          <ReferenceProvider>
            <div className='container'>
              <div className='row'>
                <div className='col'>
                  <button onClick={() => setActivePage(Page.TrafficRules)}>Правила дорожного движения</button>
                </div>
                <div className='col'>
                  <button onClick={() => setActivePage(Page.Konspekt)}>Конспект</button>
                </div>
                <div className='col'>
                  <button onClick={() => setActivePage(Page.RoadSigns)}>Дорожные знаки</button>
                </div>
                <div className='col'>
                  <button onClick={() => setActivePage(Page.RoadMarkings)}>Дорожная разметка</button>
                </div>
              </div>
            </div>
            {activePage === Page.TrafficRules && (
              <div className='container'>
                <NumericSummary />

                <MDXProvider components={components}>
                  <Suspense fallback={<LoadingPost />}>
                    <Post1 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post2 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post3 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post4 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post5 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post6 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post7 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post8 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post9 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post10 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post11 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post12 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post13 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post14 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post15 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post16 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post17 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post18 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post19 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post20 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post21 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post22 />
                  </Suspense>
                  <Suspense fallback={<LoadingPost />}>
                    <Post23 />
                  </Suspense>
                </MDXProvider>
              </div>
            )}

            {activePage === Page.Konspekt && (
              <div className='container'>
                <Konspekt />
              </div>
            )}

            {activePage === Page.RoadMarkings && (
              <Suspense fallback={<LoadingPost />}>
                <RoadMarkingsPage />
              </Suspense>
            )}

            {activePage === Page.RoadSigns && (
              <Suspense fallback={<LoadingPost />}>
                <RoadSignsPage />
              </Suspense>
            )}
          </ReferenceProvider>
        </PageProvider>
      </AppSettingsProvider>
    </ThemeProvider>
  );
};

export default Application;
