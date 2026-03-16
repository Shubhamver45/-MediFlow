/* ═══════════════════════════════════════════════
   MediFlow Cloud — Seed / Demo Data
   This is the initial state loaded by DataContext
   when no persisted data exists in localStorage.

   In production, analytics data arrives via API
   calls to your backend / AWS services. These
   values serve as UI scaffolding defaults only.

   AWS resource identifiers come from aws.config.js
   so they always match your deployed environment.
   ═══════════════════════════════════════════════ */

import { THEME }                              from './theme.config.js';
import { AWS_CONFIG }                         from './aws.config.js';
import { ROLES, PERMISSIONS, ACCESS_MATRIX } from './roles.config.js';

const C = THEME; // alias for brevity

export const SEED_DATA = {

  /* ══════════════════════════════════════════
     MODULE 1 — Dashboard
  ══════════════════════════════════════════ */
  dashboardKpis: [
    { label: 'Total Patients Today', value: 4821,  suffix: '',   color: C.primary, icon: '👥', trend: '+12.3%', trendUp: true  },
    { label: 'Avg Length of Stay',   value: 3.4,   suffix: ' d', color: C.mint,    icon: '🕐', trend: '-0.3d',  trendUp: false },
    { label: '30-Day Readmission',   value: 12.7,  suffix: '%',  color: C.warning, icon: '🔄', trend: '-1.5%',  trendUp: false },
    { label: 'Bed Occupancy Rate',   value: 87.3,  suffix: '%',  color: C.danger,  icon: '🛏️', trend: '+2.1%',  trendUp: true  },
  ],

  patientVolume: [
    { name: 'Jan 6',  Emergency: 42, Cardiology: 35, Oncology: 28, Ortho: 22, Neurology: 18 },
    { name: 'Jan 13', Emergency: 45, Cardiology: 32, Oncology: 30, Ortho: 25, Neurology: 20 },
    { name: 'Jan 20', Emergency: 48, Cardiology: 38, Oncology: 27, Ortho: 28, Neurology: 22 },
    { name: 'Jan 27', Emergency: 52, Cardiology: 36, Oncology: 31, Ortho: 24, Neurology: 19 },
    { name: 'Feb 3',  Emergency: 47, Cardiology: 40, Oncology: 33, Ortho: 26, Neurology: 21 },
    { name: 'Feb 10', Emergency: 55, Cardiology: 37, Oncology: 29, Ortho: 30, Neurology: 24 },
    { name: 'Feb 17', Emergency: 50, Cardiology: 42, Oncology: 35, Ortho: 27, Neurology: 23 },
    { name: 'Feb 24', Emergency: 53, Cardiology: 39, Oncology: 32, Ortho: 29, Neurology: 25 },
  ],

  liveAlerts: [
    { type: 'critical', color: C.danger,  msg: 'ICU Bed capacity approaching critical threshold',  time: '2 min ago',  newest: true },
    { type: 'warning',  color: C.warning, msg: 'Pharmacy stock alert: supply level low',            time: '8 min ago'               },
    { type: 'info',     color: C.primary, msg: 'Lab results pending review — check queue',          time: '15 min ago'              },
    { type: 'success',  color: C.mint,    msg: `Backup completed — synced to ${AWS_CONFIG.s3.rawBucket}`, time: '22 min ago'        },
    { type: 'warning',  color: C.warning, msg: 'MRI Queue: 12 patients waiting (avg 45 min)',       time: '31 min ago'              },
  ],

  alosData: [
    { dept: 'ICU',          days: 6.2 },
    { dept: 'Cardiology',   days: 4.8 },
    { dept: 'Oncology',     days: 5.4 },
    { dept: 'Neurology',    days: 3.9 },
    { dept: 'Orthopedics',  days: 3.2 },
    { dept: 'General',      days: 2.1 },
    { dept: 'Emergency',    days: 1.4 },
  ],

  deptCapacity: [
    { dept: 'ICU',        occupied: 18, total: 20 },
    { dept: 'Cardiology', occupied: 32, total: 40 },
    { dept: 'Emergency',  occupied: 28, total: 30 },
    { dept: 'Oncology',   occupied: 19, total: 25 },
    { dept: 'General',    occupied: 42, total: 60 },
    { dept: 'Neurology',  occupied: 14, total: 25 },
  ],

  /* ══════════════════════════════════════════
     MODULE 2 — Readmission Analytics
  ══════════════════════════════════════════ */
  readmissionTrend: [
    { month: 'Aug', rate: 14.2 },
    { month: 'Sep', rate: 13.8 },
    { month: 'Oct', rate: 15.1 },
    { month: 'Nov', rate: 14.5 },
    { month: 'Dec', rate: 13.2 },
    { month: 'Jan', rate: 12.7 },
  ],

  riskHeatmap: [
    { age: '18–30', low: 4,  med: 8,  high: 12, crit: 6  },
    { age: '31–45', low: 6,  med: 12, high: 18, crit: 10 },
    { age: '46–60', low: 8,  med: 16, high: 24, crit: 22 },
    { age: '61–75', low: 10, med: 22, high: 28, crit: 35 },
    { age: '75+',   low: 14, med: 26, high: 32, crit: 41 },
  ],

  /* Patient IDs are pseudo-anonymised — no real PHI stored in frontend */
  highRiskPatients: [
    { id: 'PT-8821', age: 72, dept: 'Cardiology', procedure: 'Bypass',   risk: 87, days: 8  },
    { id: 'PT-3310', age: 77, dept: 'Cardiology', procedure: 'Stent',    risk: 81, days: 6  },
    { id: 'PT-4432', age: 68, dept: 'Oncology',   procedure: 'Chemo',    risk: 76, days: 12 },
    { id: 'PT-9914', age: 55, dept: 'Neurology',  procedure: 'Lumbar',   risk: 64, days: 21 },
    { id: 'PT-2287', age: 81, dept: 'General',    procedure: 'Hip Rep',  risk: 58, days: 18 },
    { id: 'PT-6630', age: 49, dept: 'Emergency',  procedure: 'Append',   risk: 29, days: 26 },
  ],

  procedureComparison: [
    { name: 'Bypass',    discharges: 124, readmissions: 18 },
    { name: 'Dialysis',  discharges: 98,  readmissions: 22 },
    { name: 'Chemo',     discharges: 156, readmissions: 28 },
    { name: 'Hip Rep',   discharges: 87,  readmissions: 12 },
    { name: 'Lumbar Fx', discharges: 64,  readmissions: 8  },
    { name: 'Append',    discharges: 112, readmissions: 6  },
  ],

  /* ══════════════════════════════════════════
     MODULE 3 — Geospatial
  ══════════════════════════════════════════ */
  hotspotData: [
    { zip: 'Zone-A', count: 847, disease: 'Cardiac',      change: 34,  alert: true },
    { zip: 'Zone-B', count: 623, disease: 'Respiratory',  change: 18               },
    { zip: 'Zone-C', count: 512, disease: 'Diabetes',     change: 7                },
    { zip: 'Zone-D', count: 398, disease: 'Infection',    change: -3               },
    { zip: 'Zone-E', count: 287, disease: 'Cardiac',      change: 12               },
  ],

  /* ══════════════════════════════════════════
     MODULE 4 — Bed & Staff
  ══════════════════════════════════════════ */
  beds: [
    'occupied','occupied','occupied','occupied','maintenance',
    'occupied','occupied','available','occupied','reserved',
    'occupied','occupied','occupied','available','occupied',
    'occupied','occupied','occupied','occupied','available',
    'occupied','occupied','reserved','occupied','occupied',
    'occupied','occupied','available','occupied','occupied',
    'occupied','occupied','occupied','occupied','occupied',
    'maintenance','occupied','occupied','occupied','occupied',
    'occupied','reserved','occupied','available','occupied',
    'maintenance','occupied','available','reserved','occupied',
  ].map((status, i) => ({ id: i + 1, status })),

  surgeData: [
    { time: '6AM',  patients: 12 },
    { time: '8AM',  patients: 38 },
    { time: '9AM',  patients: 56 },
    { time: '10AM', patients: 67 },
    { time: '11AM', patients: 74 },
    { time: '12PM', patients: 89 },
    { time: '1PM',  patients: 82 },
    { time: '2PM',  patients: 71 },
    { time: '4PM',  patients: 91 },
    { time: '5PM',  patients: 85 },
    { time: '6PM',  patients: 69 },
    { time: '8PM',  patients: 47 },
    { time: '10PM', patients: 28 },
  ],

  staffData: [
    { dept: 'Emergency', shift: 'Day', doctors: 8,  nurses: 24, status: 'Optimal'      },
    { dept: 'ICU',       shift: 'Day', doctors: 6,  nurses: 18, status: 'Optimal'      },
    { dept: 'General',   shift: 'Day', doctors: 12, nurses: 28, status: 'Understaffed' },
    { dept: 'Oncology',  shift: 'Day', doctors: 4,  nurses: 14, status: 'Overstaffed'  },
    { dept: 'Surgery',   shift: 'Day', doctors: 7,  nurses: 21, status: 'Optimal'      },
  ],

  /* ══════════════════════════════════════════
     MODULE 5 — Data Lake Explorer
  ══════════════════════════════════════════ */
  explorerKpis: [
    { label: 'Queries Today',    value: 847,    color: C.primary },
    { label: 'Data Scanned',     value: '3.2 GB', color: C.mint  },
    { label: 'Est. Cost',        value: '$1.28', color: C.warning },
    { label: 'Active Crawlers',  value: 3,      color: C.primary  },
  ],

  /* Schema keys use configured bucket names so they always match the real data lake */
  schemaTree: {
    [AWS_CONFIG.s3.rawBucket]: {
      patients: [
        { name: 'patient_id', type: 'STRING'  },
        { name: 'age',        type: 'INT'     },
        { name: 'diagnosis',  type: 'STRING'  },
        { name: 'zip',        type: 'STRING'  },
      ],
      admissions: [
        { name: 'adm_id',     type: 'STRING'  },
        { name: 'patient_id', type: 'STRING'  },
        { name: 'dept',       type: 'STRING'  },
        { name: 'adm_date',   type: 'DATE'    },
        { name: 'discharge',  type: 'DATE'    },
      ],
      billing: [
        { name: 'bill_id',    type: 'STRING'  },
        { name: 'patient_id', type: 'STRING'  },
        { name: 'charge',     type: 'FLOAT'   },
        { name: 'insurance',  type: 'BOOLEAN' },
      ],
    },
    [AWS_CONFIG.s3.processedBucket]: {
      agg_daily: [
        { name: 'date',    type: 'DATE'   },
        { name: 'dept',    type: 'STRING' },
        { name: 'count',   type: 'INT'    },
        { name: 'avg_los', type: 'FLOAT'  },
      ],
      readmissions: [
        { name: 'patient_id',  type: 'STRING'  },
        { name: 'readmit_30d', type: 'BOOLEAN' },
        { name: 'risk_score',  type: 'FLOAT'   },
      ],
    },
  },

  /* SQL queries reference the configured Glue database so they work against the real catalog */
  savedQueries: [
    {
      name: 'ALOS by Dept',
      sql: `SELECT department, AVG(los) AS avg_los,\n  COUNT(*) AS total_patients,\n  SUM(CASE WHEN readmit_30d THEN 1 ELSE 0 END) AS readmissions\nFROM ${AWS_CONFIG.glue.database}.admissions\nGROUP BY department\nORDER BY avg_los DESC;`,
    },
    {
      name: 'Top Readmissions',
      sql: `SELECT patient_id, risk_score, diagnosis\nFROM ${AWS_CONFIG.glue.database}.readmissions\nWHERE readmit_30d = TRUE\nORDER BY risk_score DESC\nLIMIT 10;`,
    },
    {
      name: 'Cost by Dept',
      sql: `SELECT a.dept, SUM(b.charge) AS total_cost,\n  AVG(b.charge) AS avg_cost\nFROM ${AWS_CONFIG.glue.database}.admissions a\nJOIN ${AWS_CONFIG.glue.database}.billing b\n  ON a.patient_id = b.patient_id\nGROUP BY a.dept\nORDER BY total_cost DESC;`,
    },
  ],

  queryResults: [
    { department: 'ICU',        avg_los: 6.2, total_patients: 342,  readmissions: 48 },
    { department: 'Cardiology', avg_los: 4.8, total_patients: 518,  readmissions: 67 },
    { department: 'Oncology',   avg_los: 5.4, total_patients: 287,  readmissions: 41 },
    { department: 'Emergency',  avg_los: 1.4, total_patients: 1204, readmissions: 86 },
    { department: 'General',    avg_los: 2.1, total_patients: 893,  readmissions: 52 },
  ],

  /* ══════════════════════════════════════════
     MODULE 6 — Compliance
  ══════════════════════════════════════════ */
  complianceChecklist: [
    { label: 'S3 Buckets Encrypted (SSE-KMS)',       passed: true  },
    { label: 'Public Access Blocked — All Buckets',  passed: true  },
    { label: 'CloudTrail Audit Logging Active',      passed: true  },
    { label: 'IAM Least Privilege Enforced',         passed: true  },
    { label: 'Patient IDs Pseudo-Anonymized',        passed: true  },
    { label: 'MFA Enabled on All IAM Users',         passed: false, warn: '2 accounts missing MFA' },
  ],

  /* Access matrix is built from roles.config.js — stays in sync when roles change */
  accessMatrix: {
    roles:       ROLES,
    permissions: PERMISSIONS,
    matrix:      ACCESS_MATRIX,
  },

  /* Audit log entries contain no real PHI — usernames are system service accounts */
  auditLog: [
    { time: '14:32:01', user: 'sys.svc.analytics', action: 'Athena:StartQuery',   resource: 'patients_tbl',                    status: 'Success' },
    { time: '14:28:44', user: 'sys.svc.etl',        action: 'S3:GetObject',        resource: AWS_CONFIG.s3.processedBucket,     status: 'Success' },
    { time: '14:15:20', user: 'unknown-ip',          action: 'IAM:CreateUser',      resource: 'root',                            status: 'Failed'  },
    { time: '13:58:11', user: 'sys.svc.crawler',     action: 'Glue:StartCrawler',   resource: AWS_CONFIG.glue.rawCrawler,        status: 'Success' },
    { time: '13:44:02', user: 'sys.svc.analytics',   action: 'S3:GetObject',        resource: AWS_CONFIG.s3.rawBucket,           status: 'Warning' },
  ],

  /* ══════════════════════════════════════════
     MODULE 7 — Architecture
  ══════════════════════════════════════════ */
  pipelineNodes: [
    { icon: '🏥', name: 'Hospital EHR Systems', desc: 'HL7 FHIR Integration',                                  color: '#4a8a8e', detail: 'Real-time data feeds'     },
    { icon: '🪣', name: 'AWS S3 Raw Zone',       desc: `${AWS_CONFIG.s3.rawBucket} — Ingestion Layer`,          color: '#0d5153', detail: 'Partitioned by date'      },
    { icon: '🔍', name: 'AWS Glue Crawler',      desc: `DB: ${AWS_CONFIG.glue.database}`,                       color: '#72e4a0', detail: 'Serverless ETL Pipeline'  },
    { icon: '⚡', name: 'AWS Athena',            desc: `Workgroup: ${AWS_CONFIG.athena.workgroup}`,             color: '#f5a623', detail: 'Serverless SQL Engine'    },
    { icon: '🐍', name: 'Python / Pandas',       desc: 'Data Transformation Layer',                            color: '#0d5153', detail: 'Automated pipelines'      },
    { icon: '📊', name: 'Tableau / QuickSight',  desc: 'Visualization Dashboards',                             color: '#72e4a0', detail: 'Active reports'           },
  ],

  infraStats: [
    { label: 'S3 Storage',        value: '2.4 TB',   color: C.primary },
    { label: 'Glue Crawlers',     value: '3/5',      color: C.mint    },
    { label: 'Athena Queries',    value: '847',      color: C.warning },
    { label: 'Monthly Cost',      value: '$234.50',  color: C.danger  },
    { label: 'IAM Roles',         value: '12',       color: C.primary },
    { label: 'Avg Query Time',    value: '2.3s',     color: C.primary },
    { label: 'Uptime 30d',        value: '99.7%',    color: C.mint    },
    { label: 'CloudTrail Events', value: '2,847',    color: C.muted   },
  ],

  costPieData: [
    { name: 'S3',       value: 68, color: '#0d5153' },
    { name: 'Athena',   value: 82, color: '#72e4a0' },
    { name: 'Glue',     value: 54, color: '#0d9baa' },
    { name: 'Transfer', value: 31, color: '#4a8a8e' },
  ],

  awsServices: ['AWS IAM', 'AWS S3', 'AWS Glue', 'AWS Athena', 'AWS KMS', 'AWS CloudTrail'],
};
