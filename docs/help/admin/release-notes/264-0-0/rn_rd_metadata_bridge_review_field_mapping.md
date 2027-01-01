---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bb8ed314ae2c75089b8bb407fe42f78272de14abd20f48c395d43e42c8ad598
title: Discover and Resolve Field Discrepancies During Semantic Model Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rd_metadata_bridge_review_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_review_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 887dec6d3f8f6083b19b1f9b5d48c6c765271fa4307ed49822542c7b044caedb
description: When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your report types use fields that exist in the source object but not in the existing DLO, the Reports Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually
products:
  - Cross Cloud
release: "264"
---
# Discover and Resolve Field Discrepancies During Semantic Model Generation

When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your report types use fields that exist in the source object but not in the existing DLO, the Reports Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How:** In the field mapping step for DLO, click **Review Fields**.

![Clicking the Review Fields link in the field mapping step of Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_click_review_fields_link.png)

In the Review Field Mapping window, select **Add All** to include the new fields to the DLO. Select **Skip All** if the fields contain sensitive data that you do not want to expose.

![Selecting the Add or Skip option in the Review Field Mapping window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_review_field_mapping_window.png)

#### See Also

- [_Salesforce Help_: Map Fields and Generate Data Lake Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&language=en_US)