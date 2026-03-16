/* ═══════════════════════════════════════════════
   MediFlow Cloud — AWS Resource Configuration
   All AWS resource identifiers come from environment
   variables so no AWS-specific names are ever
   committed to source control.
   ═══════════════════════════════════════════════ */

export const AWS_CONFIG = {
  /** AWS region where all resources are provisioned */
  region: import.meta.env.VITE_AWS_REGION ?? 'us-east-1',

  s3: {
    /** Raw / ingestion zone — CSV dumps land here directly from EHR */
    rawBucket: import.meta.env.VITE_S3_RAW_BUCKET ?? 'mediflow-raw',

    /** Processed / curated zone — Glue outputs clean Parquet here */
    processedBucket: import.meta.env.VITE_S3_PROCESSED_BUCKET ?? 'mediflow-processed',

    /** Staging zone — intermediate transforms before promotion */
    stagingBucket: import.meta.env.VITE_S3_STAGING_BUCKET ?? 'mediflow-staging',

    /** Athena query result output bucket */
    athenaBucket: import.meta.env.VITE_S3_ATHENA_BUCKET ?? 'mediflow-athena-results',
  },

  athena: {
    /** Athena workgroup — controls cost limits and result locations */
    workgroup: import.meta.env.VITE_ATHENA_WORKGROUP ?? 'primary',

    /** Glue Data Catalog name */
    catalog: import.meta.env.VITE_ATHENA_CATALOG ?? 'AwsDataCatalog',
  },

  glue: {
    /** Glue database / catalog namespace used in all Athena SQL queries */
    database: import.meta.env.VITE_GLUE_DATABASE ?? 'mediflow_catalog',

    /** Name of the Glue Crawler that scans the raw zone */
    rawCrawler: import.meta.env.VITE_GLUE_RAW_CRAWLER ?? 'mediflow-raw-crawler',
  },
};
