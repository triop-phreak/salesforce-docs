---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bca004e4c03da6c9458912eb8374e6566f5d45c408d3136feae33d7539ee925c
title: Push Flare Content into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_flare_push_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_flare_push_connector.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5835b4c3eb88930c0198bc4928268d945bdc33eb6441f2fbfa036e645bb49346
description: Import your organization's MadCap Flare technical documentation into Data 360 using the Flare Push Connector. Configure Flare to publish HTML5 content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
products:
  - Cross Cloud
release: "262"
---
# Push Flare Content into Data 360

Import your organization's MadCap Flare technical documentation into Data 360 using the Flare Push Connector. Configure Flare to publish HTML5 content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Data 360.

**When:** This feature is generally available as of August 2026.

**Who:** The change is available to users with a System Administrator profile or the Data Cloud Architect permission set.

**Why:** Push Connectors introduce a new data ingestion pattern for Data 360. Instead of Data 360 pulling data from external systems, you configure the source system to push content to Data 360 when and how you choose. This approach gives you more control over when and how content is published, making it ideal for content management systems like MadCap Flare where content updates follow a publishing workflow.

**How:** Set up an SFTP staging area in Data 360 and generate SSH keys. Configure MadCap Flare to push HTML5 content to the staging area whenever you publish. In Data 360, create a Push Connector pointing to your staging area, then create an Unstructured Data Lake Object (UDLO) to process the incoming content. Optionally, enable content harmonization and semantic search to make your documentation searchable across your organization.

#### See Also

- [_Salesforce Developer_: Flare Push Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-flare-connector.html)