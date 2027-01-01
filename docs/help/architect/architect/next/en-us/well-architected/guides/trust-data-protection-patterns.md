---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 2e7c7e00ae16703f8e9798ca01363c51c08027f6fccd657d741fcb4254466ecc
title: Data Protection Patterns
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/well-architected/guides/trust-data-protection-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/well-architected/guide/trust-data-protection-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: c1663e1f50ab4bac90498c425def79a84ff23aadea6f65c9fe34fa5150d77d04
products:
  - Well-Architected Framework
  - Architect Site Content Repo
---
# Data Protection Patterns

<br>

Learn more about Well-Architected [Trust](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/trust.html) → [Data Protection and Privacy](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/trust.html#data-protection-and-privacy)

## Data Classification

**Patterns**

| Where to look | What good looks like |
| --- | --- |
| Data classification scheme | ✅ Classification scheme documented with levels (Public, Internal, Confidential, Restricted)<br>✅ Business examples provided for each classification level<br>✅ Classification scheme aligned to regulatory obligations (HIPAA, PCI DSS, GDPR)<br>✅ Data modelers trained to apply classification consistently during design<br>✅ New fields classified as part of data modeling process, not retroactively |
| Field-level classification | ✅ Classification applied at field level, not just object level<br>✅ Fields within a single object may have different classifications<br>✅ Field-level security reflects classification distinctions<br>✅ Unclassified data defaults to highest appropriate protection level<br>✅ Classification drives protection controls (encryption, access, retention) |
| Custom objects and fields | ✅ All custom objects have documented data classification<br>✅ Sensitive fields (salary, SSN, PHI, payment data) classified as Confidential or Restricted<br>✅ Public fields (company name, website) documented as Public<br>✅ Classification metadata captured in field descriptions<br>✅ Classification reviewed during code reviews and ARB |
| Standard objects | ✅ Standard object fields evaluated against classification scheme<br>✅ Shield Platform Encryption enabled for Restricted standard fields<br>✅ Field-level security applied to Confidential standard fields<br>✅ Reports and list views filtered to prevent exposure of sensitive standard fields |
| Integration data | ✅ Data flowing through integrations classified before implementation<br>✅ External system data sensitivity evaluated and documented<br>✅ Integration endpoints handling Restricted data use certificate-based auth<br>✅ Data classification preserved across system boundaries |
| Compliance mapping | ✅ HIPAA PHI fields identified and marked Restricted<br>✅ PCI cardholder data avoided in Salesforce where possible—tokenized via payment gateway for scope reduction; where it must be stored, use Encrypted Custom Fields under PCI DSS controls<br>✅ GDPR personal data identified and subject to privacy controls<br>✅ SOX financial data classified and subject to segregation of duties |

**Anti-Patterns**

| Where to look | What bad looks like |
| --- | --- |
| Uniform protection | ⚠️ Same protection applied to all fields regardless of sensitivity<br>⚠️ Low-value data overprotected (wasting resources) while high-value data is underprotected<br>⚠️ Public company information treated the same as PHI or payment card data<br>⚠️ Every field encrypted "just to be safe" without classification justification |
| Retroactive classification | ⚠️ Data classified after deployment to production<br>⚠️ Sensitive data discovered through compliance audits rather than design reviews<br>⚠️ Data classified only after security incidents<br>⚠️ "We'll figure out classification later" is the default during development |
| Object-level only classification | ⚠️ Entire objects classified uniformly when fields have different sensitivity<br>⚠️ Object-level access granted without field-level security for sensitive fields<br>⚠️ All fields on Account or Contact objects assumed to have the same classification<br>⚠️ Object permissions used as the only access control for mixed-sensitivity objects |
| Tribal knowledge | ⚠️ Classification undocumented, existing only in key people's knowledge<br>⚠️ Developers relied on to "just know" which fields are sensitive<br>⚠️ No written classification scheme accessible to all data modelers<br>⚠️ New team members onboarded without classification training |

## Encryption

**Patterns**

| Where to look | What good looks like |
| --- | --- |
| Encryption at rest | ✅ All data encrypted at infrastructure level through Hyperforce<br>✅ Shield Platform Encryption enabled for Restricted data<br>✅ Encryption scheme (probabilistic, deterministic, case-sensitive deterministic) selected based on query and uniqueness requirements<br>✅ Encryption trade-offs evaluated during data model design |
| Shield Platform Encryption strategy | ✅ Probabilistic encryption (the default and recommended scheme) used for most Restricted fields where filtering and exact-match search aren't required<br>✅ Deterministic encryption used for fields requiring exact-match WHERE clauses or uniqueness<br>✅ Case-sensitive deterministic used where case distinction matters for business logic<br>✅ Encrypted field behavior tested before production deployment<br>✅ Formula field references to encrypted fields handled appropriately (moved to Apex if needed) |
| Key management | ✅ Key rotation procedures documented and automated<br>✅ Key destruction scenarios tested during disaster recovery exercises<br>✅ Customer-managed keys (BYOK) evaluated for compliance requiring explicit key control<br>✅ Key revocation procedures documented<br>✅ Encryption key lifecycle managed according to compliance requirements |
| Encryption in transit | ✅ TLS 1.2 or higher required for all integrations<br>✅ Certificate-based mutual authentication for integrations handling Restricted data<br>✅ HSTS headers configured for Experience Cloud sites to prevent protocol downgrade<br>✅ TLS certificate expiration monitored and automated renewal configured<br>✅ Weak ciphers and protocols disabled |
| Code and configuration | ✅ Credentials never embedded in code, configuration files, or version control<br>✅ Named credentials and external credentials used to manage authentication centrally<br>✅ Credential rotation capabilities built into architecture<br>✅ Named credentials abstract authentication from code, enabling updates without code changes |
| AppExchange packages | ✅ Package security requirements evaluated before installation<br>✅ Encrypted fields accessible to packages only when business-justified<br>✅ Package data access patterns monitored through Event Monitoring<br>✅ Packages requiring access to Restricted data subject to enhanced review |

**Anti-Patterns**

| Where to look | What bad looks like |
| --- | --- |
| Encryption without evaluation | ⚠️ Probabilistic encryption enabled on all fields without testing<br>⚠️ Critical reports found in production to fail because encrypted fields cannot be aggregated<br>⚠️ Encryption enabled on formula field sources without understanding impact<br>⚠️ Fields used in SOQL LIKE or STARTS WITH queries are encrypted, even though neither probabilistic nor deterministic encryption supports partial-match operators |
| Embedded credentials | ⚠️ Credentials embedded in code, custom settings, or version control<br>⚠️ API keys, passwords, and certificates hardcoded in Apex classes<br>⚠️ Credentials committed to source control repositories<br>⚠️ Credentials stored in custom metadata or custom settings instead of named credentials |
| Weak or legacy protocols | ⚠️ TLS 1.0 or 1.1 accepted (deprecated and vulnerable)<br>⚠️ Username-password OAuth flow allowed when JWT bearer is available<br>⚠️ Self-signed certificates accepted in production integrations<br>⚠️ Certificate validation disabled "to make integration work" |
| No key management | ⚠️ Shield Platform Encryption enabled without key rotation procedures<br>⚠️ No documented key destruction scenarios<br>⚠️ Default keys used without evaluating customer-managed keys for compliance<br>⚠️ Key rotation and revocation procedures never tested |
| Over-encryption | ⚠️ Public or Internal classification data encrypted, adding cost without benefit<br>⚠️ Shield Platform Encryption enabled on every field, creating unnecessary complexity<br>⚠️ BYOK used when compliance doesn't require it (adds operational overhead)<br>⚠️ Encryption mandated where data classification doesn't justify it |

## Data Masking

**Patterns**

| Where to look | What good looks like |
| --- | --- |
| Sandbox strategy | ✅ Restricted data never enters development or testing environments<br>✅ Partial sandbox copying excludes Restricted objects and fields<br>✅ Sandbox templates define which objects and fields to include by environment type<br>✅ Data Mask & Seed configured for sandboxes that require production-like data |
| Data Mask rules | ✅ Data Mask rules obfuscate sensitive fields while preserving data characteristics<br>✅ Patterns maintain referential integrity (same input produces same masked output)<br>✅ Email addresses masked but remain valid format for testing<br>✅ Phone numbers masked but remain valid format<br>✅ Dates shifted consistently maintaining relative relationships<br>✅ Numeric fields randomized within realistic ranges |
| Synthetic data | ✅ Development environments use synthetic data generation<br>✅ Synthetic data has realistic characteristics enabling effective testing<br>✅ No production data ever required for development<br>✅ Test data generation automated in development pipelines |
| Non-production environments | ✅ Production data never copied to personal developer orgs<br>✅ Screen captures and demos use masked or synthetic data<br>✅ Training environments use synthetic data or heavily masked production data<br>✅ Contractor and vendor access to non-production data restricted to Business Use Only classification |

**Anti-Patterns**

| Where to look | What bad looks like |
| --- | --- |
| Production data in sandboxes | ⚠️ Full sandboxes refreshed with unmasked production data for development<br>⚠️ Restricted data copied to developer sandboxes for convenience<br>⚠️ Developers granted broad access to production-data sandboxes<br>⚠️ Sandboxes refreshed with sensitive data "because testing is easier with real data" |
| No synthetic data | ⚠️ Production data relied on solely for all testing<br>⚠️ No synthetic data generation for development environments<br>⚠️ "We need real data" assumed without evaluating synthetic alternatives<br>⚠️ Manual test data created when generation can be automated |

## Privacy by Design

**Patterns**

| Where to look | What good looks like |
| --- | --- |
| Data minimization | ✅ Only data necessary for stated business purposes collected<br>✅ Every field addition challenged with "what architectural decision requires this data?"<br>✅ Data no longer serving collection purpose removed<br>✅ Optional fields clearly marked and not required without business justification<br>✅ Historical data retention aligned to legal basis, not "keep everything forever" |
| Purpose limitation | ✅ Permission sets restrict data access based on job function purpose<br>✅ Marketing users cannot access support case details without documented justification<br>✅ Sales users cannot access customer service histories unless job requires it<br>✅ Cross-functional data access requires explicit approval and monitoring<br>✅ Data access purpose documented in permission set descriptions |
| Consent management | ✅ Consent captured at individual level for marketing, analytics, optional processing<br>✅ Consent is granular (purpose-specific), not binary blanket consent<br>✅ Consent withdrawal workflows propagate across integrated systems<br>✅ Consent decisions tracked with timestamp, version, and mechanism<br>✅ Consent UI clearly explains what user is consenting to |
| Data subject rights | ✅ Access request workflows provide data copies within the deadline the governing regulation sets for your deployment<br>✅ Rectification workflows correct inaccuracies with audit trail<br>✅ Erasure workflows delete data where legally permissible (considering retention obligations)<br>✅ Portability workflows export data in machine-readable format<br>✅ Data subject rights workflows tested regularly to validate timelines<br>✅ Workflow automation ensures regulatory timelines met consistently |
| Privacy controls | ✅ Privacy controls enforced technically, not just through policy<br>✅ Sharing rules implement purpose limitation<br>✅ Field-level security protects sensitive attributes<br>✅ Audit trails capture privacy-relevant events<br>✅ Privacy controls validated in CI/CD pipelines |

**Anti-Patterns**

| Where to look | What bad looks like |
| --- | --- |
| Collect everything | ⚠️ "Collect all possible data, we might need it someday" approach<br>⚠️ Fields added without documented business purpose<br>⚠️ Data kept indefinitely without retention justification<br>⚠️ Optional data collected by making fields required |
| Blanket consent | ⚠️ Single "agree to terms" consent for all purposes<br>⚠️ Marketing consent combined with service delivery in a single checkbox<br>⚠️ Consent made all-or-nothing when purposes are separable<br>⚠️ Consent buried in 20-page terms and conditions |
| Policy without enforcement | ⚠️ Privacy policy describes ideal practices that are not technically enforced<br>⚠️ User training relied on to prevent inappropriate data access<br>⚠️ Privacy principles documented without implementing technical controls<br>⚠️ Policy compliance assumed without monitoring and validation |
| Manual data subject requests | ⚠️ GDPR/CCPA requests handled through manual IT tickets taking months<br>⚠️ No documented procedures for access, rectification, erasure, portability<br>⚠️ The request-completion window the governing regulation sets for your deployment is missed<br>⚠️ Request workflows found during audits to not exist |
| Excessive data sharing | ⚠️ Broad data access granted across departments without purpose justification<br>⚠️ Marketing allowed access to support case details<br>⚠️ Sales allowed access to customer service histories without documented need<br>⚠️ Public Read/Write OWD used for objects containing personal data |

## Data Residency

**Patterns**

| Where to look | What good looks like |
| --- | --- |
| Hyperforce regional deployment | ✅ Org provisioned in Hyperforce region meeting data residency requirements<br>✅ Data storage and processing occur within required geographic boundaries<br>✅ Regional requirements documented and validated before provisioning<br>✅ Multi-region requirements addressed through multi-org architecture where necessary |
| Data flow mapping | ✅ Data flow maps document where data originates, transits, and resides<br>✅ Cross-border data transfers identified and evaluated against regulations<br>✅ Standard contractual clauses or binding corporate rules for international transfers<br>✅ Data transit paths evaluated for residency compliance, not just storage location |
| Data residency scope | ✅ Data storage location (which Hyperforce region)<br>✅ Data processing location (compute regions)<br>✅ Backup storage location<br>✅ Log and audit trail storage location<br>✅ Integration transit paths evaluated for cross-border data movement |
| Multi-org architecture | ✅ Multi-org architecture used when regulatory requirements cannot be met within single org<br>✅ Each org provisioned in appropriate region for its data<br>✅ Integration patterns respect data residency constraints<br>✅ Operational complexity trade-offs documented in ADRs |
| Compliance validation | ✅ Data residency requirements documented by jurisdiction<br>✅ Hyperforce region selection validated against requirements before provisioning<br>✅ Periodic audits confirm data remains within required boundaries<br>✅ Changes to residency regulations trigger architecture review |

**Anti-Patterns**

| Where to look | What bad looks like |
| --- | --- |
| Residency oversight | ⚠️ Data residency violations discovered during compliance audits<br>⚠️ Orgs provisioned without evaluating regional requirements<br>⚠️ "Cloud is cloud" assumed without considering data location regulations<br>⚠️ Jurisdictions added without reviewing residency obligations |
| Transit ignoring residency | ⚠️ Only storage location considered while transit paths are ignored<br>⚠️ Data routed through regions outside compliance boundaries<br>⚠️ Integration middleware used in non-compliant regions<br>⚠️ Backups stored in different regions than primary data |
| Unnecessary multi-org | ⚠️ Multi-org architecture used when a single org with Hyperforce regions is sufficient<br>⚠️ Operational complexity, licensing costs, and integration overhead multiplied without regulatory necessity<br>⚠️ Multi-org implemented "just to be safe" without a specific compliance requirement<br>⚠️ Multi-org used by default when data classification and access controls are sufficient |
