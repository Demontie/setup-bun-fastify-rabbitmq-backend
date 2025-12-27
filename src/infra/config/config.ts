export interface IConfig {
  port: number;
  bucketName: string;
  authSecretKey: string;
  authRefreshSecretKey: string;
  stripeWebhookSecret?: string;
  rabbitMQ: {
    url: string;
  };
  database: {
    url: string;
    provider: string;
    // directUrl: string;
  };
  environment: string;
}

export class Config {
  private static instance: Config;
  private config: IConfig;

  private constructor() {
    this.config = this.loadConfig();
  }

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }

  loadConfig(): IConfig {
    const port = parseInt(process.env.PORT || '4000', 10);
    const rabbitMQUrl = process.env.RABBITMQ_URL;
    const databaseUrl = process.env.DATABASE_URL;
    const provider = process.env.DATABASE_PROVIDER;
    const environment = process.env.NODE_ENV;
    const bucketName = process.env.BUCKET_NAME;
    const authSecretKey = process.env.AUTH_SECRET_KEY;
    const authRefreshSecretKey = process.env.AUTH_REFRESH_SECRET_KEY;
    const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    // const directUrl = process.env.DIRECT_URL;

    if (!rabbitMQUrl) {
      throw new Error('RABBITMQ_URL environment variable is required');
    }

    if (!databaseUrl) {
      throw new Error('DATABASE_URL environment variable is required');
    }

    if (!provider) {
      throw new Error('DATABASE_PROVIDER environment variable is required');
    }

    if (!environment) {
      throw new Error('NODE_ENV environment variable is required');
    }

    if (!bucketName) {
      throw new Error('BUCKET_NAME environment variable is required');
    }

    if (!authSecretKey) {
      throw new Error('AUTH_SECRET_KEY environment variable is required');
    }

    if (!authRefreshSecretKey) {
      throw new Error(
        'AUTH_REFRESH_SECRET_KEY environment variable is required',
      );
    }

    // if (!directUrl) {
    //   throw new Error('DIRECT_URL environment variable is required');
    // }

    // Atualiza o estado interno para refletir mudanças de ambiente em runtime
    this.config = {
      port,
      bucketName,
      authSecretKey,
      authRefreshSecretKey,
      stripeWebhookSecret,
      rabbitMQ: {
        url: rabbitMQUrl,
      },
      database: {
        url: databaseUrl!,
        provider: provider!,
        // directUrl: directUrl!,
      },
      environment,
    };

    return this.config;
  }

  getConfig(): IConfig {
    return this.config;
  }

  isDevelopment(): boolean {
    return this.config.environment === 'development';
  }

  isProduction(): boolean {
    return this.config.environment === 'production';
  }

  isTesting(): boolean {
    return this.config.environment === 'testing';
  }
}
