---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c197f5cdc3b8aa91b836ee7aee286b40ff30cc5913cdb32df1d101ccec898c4d
title: Push Unstructured Content Over SFTP to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_sftp_unstructured_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_sftp_unstructured_connector.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36177c447a6831e0a751304aaabe5a9590c97a22a955ad308b5f114a0c09e240
description: Import unstructured content from any source system into Data 360 using the SFTP Unstructured Connector. Push content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
products:
  - Cross Cloud
release: "262"
---
# Push Unstructured Content Over SFTP to Data 360

Import unstructured content from any source system into Data 360 using the SFTP Unstructured Connector. Push content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Data 360.

**When:** This feature is generally available as of August 2026.

**Who:** The change is available to users with a System Administrator profile or the Data Cloud Architect permission set.

**Why:** Push Connectors introduce a new data ingestion pattern for Data 360. Instead of Data 360 pulling data from external systems, you configure the source system to push content to Data 360 when and how you choose. The SFTP Unstructured Connector gives you this same control for any source system that can publish over SFTP, without requiring a connector built for a specific content management system.

**How:** Set up an SFTP staging area in Data 360 and generate SSH keys. Configure your source system to push unstructured content to the staging area whenever you publish. In Data 360, create an SFTP Unstructured Connector pointing to your staging area, then create an Unstructured Data Lake Object (UDLO) to process the incoming content. Optionally, enable content harmonization and semantic search to make your content searchable across your organization.

#### See Also

- [_Salesforce Developer_: SFTP Unstructured Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sftp-unstructured-connector.html)