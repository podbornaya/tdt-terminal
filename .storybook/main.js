

/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
  "stories": [
    "../tdt-prototype/src/stories/TildaPatterns.mdx",
    "../tdt-prototype/src/stories/components/MarqueeBuilder.stories.js",
    "../tdt-prototype/src/stories/components/TochkaFormBuilder.stories.js",
    "../tdt-prototype/src/stories/components/PhotoSpaceBuilder.stories.js"
  ],
  "addons": [
    "@storybook/addon-webpack5-compiler-swc",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-webpack5",
  "staticDirs": [
    "../tdt-prototype/public"
  ]
};
export default config;
