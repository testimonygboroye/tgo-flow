import { assertSafeTestDatabaseTarget } from './testDatabaseSafety';

const safeUri = 'mongodb+srv://test-user:do-not-log-this@cluster.example/tgo_flow_test?retryWrites=true';

describe('test database cleanup safety', () => {
  it('allows an explicitly approved database with a separate test segment', () => {
    expect(() => assertSafeTestDatabaseTarget(safeUri, 'test', 'true')).not.toThrow();
  });

  it('requires the test runtime', () => {
    expect(() => assertSafeTestDatabaseTarget(safeUri, 'production', 'true'))
      .toThrow('NODE_ENV must be "test"');
  });

  it('requires explicit cleanup opt-in', () => {
    expect(() => assertSafeTestDatabaseTarget(safeUri, 'test', undefined))
      .toThrow('ALLOW_TEST_DB_CLEANUP=true');
  });

  it('rejects a missing MongoDB URI', () => {
    expect(() => assertSafeTestDatabaseTarget(undefined, 'test', 'true'))
      .toThrow('MONGODB_URI is not configured');
  });

  it('rejects non-MongoDB connection strings', () => {
    expect(() => assertSafeTestDatabaseTarget('https://db.example/tgo_flow_test', 'test', 'true'))
      .toThrow('must use MongoDB');
  });

  it('rejects database names without a separate test segment', () => {
    expect(() => assertSafeTestDatabaseTarget('mongodb://localhost:27017/tgo_flow', 'test', 'true'))
      .toThrow('must contain a separate "test" segment');
  });

  it('rejects production-like database names even when they also contain test', () => {
    expect(() => assertSafeTestDatabaseTarget('mongodb://localhost:27017/prod_test', 'test', 'true'))
      .toThrow('production-like database names are not allowed');
  });

  it('does not include connection credentials in validation errors', () => {
    let message = '';
    try {
      assertSafeTestDatabaseTarget(
        'mongodb+srv://test-user:do-not-log-this@cluster.example/production',
        'test',
        'true',
      );
    } catch (error) {
      message = error instanceof Error ? error.message : String(error);
    }
    expect(message).not.toContain('do-not-log-this');
  });
});
