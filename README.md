# Reproducer: `performance.now` of `@react-native/jest-preset` retains every scheduler call

`@react-native/jest-preset` defines `performance.now` as `jest.fn(Date.now)`. React's scheduler calls it on every work loop iteration, and the mock records every call until the test file ends.

```sh
cd ReproducerApp
yarn install
yarn jest __tests__/PerformanceNow.test.tsx
```

The test renders a component that re-renders every 16 ms, advances fake timers by one minute, then prints and checks how many calls the preset's mock has recorded. With `react-native@0.89.1` it fails with about 135,000 recorded calls.

---

# React Native Reproducer

> [!IMPORTANT]  
> Do not just **fork** this repository, but use instead the [![Use this template](https://img.shields.io/badge/-Use%20this%20template-brightgreen)](https://github.com/cortinico/reproducer-react-native/generate) button on GitHub.

This is the React Native **reproducer** template. 

You can use this template to create a minimal, complete, and reproducible project that the community can use to understand what's your problem. You can read more about the principles of a good reproducible project [here](https://stackoverflow.com/help/mcve).

This template is up to date with `react-native@latest` as you can find it on [npm](https://www.npmjs.com/package/react-native/v/latest).

## How to use this repository

1. Click on [![Use this template](https://img.shields.io/badge/-Use%20this%20template-brightgreen)](https://github.com/cortinico/reproducer-react-native/generate) button to create a new repository starting from this one.
2. Git clone your repository locally.
3. Edit the project to reproduce the failure you're seeing.
4. Push your changes, so that Github Actions can run the CI.
