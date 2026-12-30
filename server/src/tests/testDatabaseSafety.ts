const TEST_DATABASE_SEGMENT = /(?:^|[-_.])test(?:$|[-_.])/i;
const PRODUCTION_DATABASE_SEGMENT = /(?:^|[-_.])(?:prod|production|live)(?:$|[-_.])/i;

export function assertSafeTestDatabaseTarget(
  uri: string | undefined,
  nodeEnv: string | undefined = process.env.NODE_ENV,
  allowCleanup: string | undefined = process.env.ALLOW_TEST_DB_CLEANUP,
): void {
  if (nodeEnv !== 'test') {
    throw new Error('Refusing destructive test database cleanup: NODE_ENV must be "test".');
  }

  if (allowCleanup !== 'true') {
    throw new Error(
      'Refusing destructive test database cleanup: set ALLOW_TEST_DB_CLEANUP=true only for a dedicated test database.',
    );
  }

  if (!uri) {
    throw new Error('Refusing destructive test database cleanup: MONGODB_URI is not configured.');
  }

  let parsed: URL;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error('Refusing destructive test database cleanup: MONGODB_URI is not a valid MongoDB URI.');
  }

  if (parsed.protocol !== 'mongodb:' && parsed.protocol !== 'mongodb+srv:') {
    throw new Error('Refusing destructive test database cleanup: MONGODB_URI must use MongoDB.');
  }

  let databaseName: string;
  try {
    const pathname = parsed.pathname.startsWith('/') ? parsed.pathname.slice(1) : parsed.pathname;
    databaseName = decodeURIComponent(pathname);
  } catch {
    throw new Error('Refusing destructive test database cleanup: database name is invalid.');
  }

  if (!databaseName || !TEST_DATABASE_SEGMENT.test(databaseName)) {
    throw new Error(
      'Refusing destructive test database cleanup: database name must contain a separate "test" segment.',
    );
  }

  if (PRODUCTION_DATABASE_SEGMENT.test(databaseName)) {
    throw new Error('Refusing destructive test database cleanup: production-like database names are not allowed.');
  }
}
