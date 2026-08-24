import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    name: 'light' | 'dark';
    fontSize: {
      base: string;
      rules: string;
    };
    colors: {
      background: string;
      text: string;
      tooltip: string;
      tooltipText: string;
    };
  }
}
