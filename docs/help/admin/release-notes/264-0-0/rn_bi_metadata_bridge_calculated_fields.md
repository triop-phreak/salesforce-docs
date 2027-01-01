---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72f54a59c23bb01b49bdf8a635a072872ae124db571e29c3e1e0a1a5cb465f2
title: Reference Base Model Fields in Extended Models and Review Calculated Field Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_metadata_bridge_calculated_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_calculated_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0da9a466468aa373f61f07e2e35f62af0142c843d60f444a9f3d2b0e22bad314
description: Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the CRM Analytics Metadata Bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results appeared one time, in the generation step, and were not stored for later reference.
products:
  - Cross Cloud
release: "264"
---
# Reference Base Model Fields in Extended Models and Review Calculated Field Results

Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the CRM Analytics Metadata Bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results appeared one time, in the generation step, and were not stored for later reference.

**Where:** This change applies to CRM Analytics in Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

**How:** From Setup, in the Quick Find box, enter Metadata, and then select **CRM Analytics Metadata Bridge.** In the History section, click the dropdown next to the semantic model, and select **View Generation Details**.

![The view generation details action in the CRM Analytics Metadata Bridge history panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_crma_bridge_history.png)

The details page shows a summary of each calculated field, such as formula, source recipe, and migration status.

![The semantic model generation details, including calculated fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_crma_bridge_history_details.png)

#### See Also

- [_Salesforce Help_: Review and Download Calculated Field Results](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_review_download_calculated_field_results.htm&language=en_US)