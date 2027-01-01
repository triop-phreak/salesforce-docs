---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6fec2321a6b64c1a9124701abb17c008f3b8a5ff43ff13f1ec05e3c81cd189
title: Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bfa33b1939ca02d6c8cd8eb2637f8a26cd3d8d8b583bd1d97a7996f00d2f632
description: Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Archive App

Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.

- **[Expand Data Residency Options in Japan and India with Hyperforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_archive_hyperforce.htm&release=260&type=5)**  
    Archive App is now available on Hyperforce in Japan and India. New customers in these regions can store their data locally to meet residency requirements. This update also streamlines the onboarding experience by removing the OAuth 2.0 flow requirement.
- **[Migrate to the Archive App for Enhanced Infrastructure](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_migrate.htm&release=260&type=5)**  
    Transition from the Archive Managed Package to the Archive app to get the latest infrastructure updates. This two-phase migration includes automated preparation and a scheduled cutover with zero downtime. Following the cutover, you have a 30-day grace period to update configurations, including custom permissions and Apex references.
- **[Anonymize Archived PII - for Compliance (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_anonymize.htm&release=260&type=5)**  
    Anonymize personally identifiable information (PII) directly in archived records to comply with Right to Be Forgotten (RTBF) requests and meet data retention obligations. Anonymize Archived PII (beta) replaces sensitive fields with non-identifiable placeholders so that data remains available for audits and analytics.
- **[Import Data from Your Local Drive](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_import_from_local_drive.htm&release=260&type=5)**  
    You can now import data directly to your local drive. This feature is limited to data only and doesn't support importing files from a local machine.