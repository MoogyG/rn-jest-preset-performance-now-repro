/**
 * @format
 */

import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';

// The jest.fn that @react-native/jest-preset installs as performance.now.
// React's scheduler keeps a reference to this object when it loads.
const presetNow = performance.now as jest.Mock;

function Ticker() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), 16);
    return () => clearInterval(id);
  }, []);
  return <Text>{count}</Text>;
}

test('the preset performance.now mock retains every call made by the scheduler', async () => {
  expect(jest.isMockFunction(presetNow)).toBe(true);
  jest.useFakeTimers();

  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<Ticker />);
  });
  // One simulated minute, re-rendering every 16 ms.
  for (let i = 0; i < 3750; i += 1) {
    await ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(16);
    });
  }

  console.log(
    `performance.now mock: ${presetNow.mock.calls.length} recorded calls`,
  );
  // Fails: the history keeps one entry per scheduler call.
  expect(presetNow.mock.calls.length).toBeLessThan(1000);
});
