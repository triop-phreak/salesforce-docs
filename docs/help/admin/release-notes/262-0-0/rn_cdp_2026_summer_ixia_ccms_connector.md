---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e525285bf761e25fcc245bb1f390f4a5f9a9199981f35b92012672472f02bcad
title: Push IXIA CCMS Content into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_ixia_ccms_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ixia_ccms_connector.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89d129b0850b20557c9cc7d7368a6b3bb8b1ae84e476bebb8bca0c53a063757d
description: Import your organization's IXIA CCMS content into Data 360 using the IXIA CCMS Push Connector. Configure IXIA CCMS to publish content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
products:
  - Cross Cloud
release: "262"
---
# Push IXIA CCMS Content into Data 360

Import your organization's IXIA CCMS content into Data 360 using the IXIA CCMS Push Connector. Configure IXIA CCMS to publish content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Data 360.

**When:** This feature is generally available as of August 2026.

**Who:** The change is available to users with a System Administrator profile or the Data Cloud Architect permission set.

**Why:** Push Connectors introduce a new data ingestion pattern for Data 360. Instead of Data 360 pulling data from external systems, you configure the source system to push content to Data 360 when and how you choose. This approach gives you more control over when and how content is published, making it ideal for content management systems like IXIA CCMS where content updates follow a publishing workflow.

**How:** Set up an SFTP staging area in Data 360 and generate SSH keys. Configure IXIA CCMS to push content to the staging area whenever you publish. In Data 360, create a Push Connector pointing to your staging area, then create an Unstructured Data Lake Object (UDLO) to process the incoming content. Optionally, enable content harmonization and semantic search to make your documentation searchable across your organization.

#### See Also

- [_Salesforce Developer_: IXIA CCMS Push Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ixia-ccms-connector.html)