---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 132ab18a85fb3d5ade57de60a8348da852ac0abedbc2cf503ecce9b4a8d9d9a6
title: Discover and Resolve Field Discrepancies During Semantic Model Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_metadata_bridge_add_missing_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_add_missing_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2da93ee6ce672fd9b237a5e96b703e61e9e561be7d2ab8a62c2d3511e8327be8
description: When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your CRM Analytics assets use fields that exist in the source object but not in the existing DLO, the Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually.
products:
  - Cross Cloud
release: "264"
---
# Discover and Resolve Field Discrepancies During Semantic Model Generation

When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your CRM Analytics assets use fields that exist in the source object but not in the existing DLO, the Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually.

**Where:** This change applies to CRM Analytics in Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

**How:** In the field mapping steps for DLO generation, click **Review Fields**.

![The review fields menu option on the DLO configuration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_crma_bridge_review_fields.png)

In the Review Field Mapping window, select **Add All** to include the new fields to the DLO. Select **Skip All** if the fields contain sensitive data that you don’t want to expose.

![The review fields mapping details page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_crma_bridge_review_fields_details.png)

#### See Also

- [_Salesforce Help_: Map Fields and Generate Data Lake Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&language=en_US)