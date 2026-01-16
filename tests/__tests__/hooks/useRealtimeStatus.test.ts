// __tests__/hooks/useRealtimeStatus.test.ts
import { renderHook } from '@testing-library/react';
import { useRealtimeStatus } from '../../../src/hooks/useRealtimeStatus';

describe('useRealtimeStatus', () => {
  test('initializes with null status when not connected', () => {
    const { result } = renderHook(() => useRealtimeStatus('test-user'));
    expect(result.current.userStatus).toBeNull();
  });
});
