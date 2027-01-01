---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be92cb84df573b1a2c79489803fe2164605945c249e200b9e127306a5b870082
title: Reference Base Model Fields in Extended Models and Review Calculated Field Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rd_metadata_bridge_calculated_fields_reference_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_calculated_fields_reference_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88a81d6c8a157fb9ddb868d1875a3c8fd2fad824bd6cda2c1ccc0f866c630c15
description: Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the Reports Metadata bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results one time, in the generation step, and were not stored for later reference.
products:
  - Cross Cloud
release: "264"
---
# Reference Base Model Fields in Extended Models and Review Calculated Field Results

Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the Reports Metadata bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results one time, in the generation step, and were not stored for later reference.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How:** From Setup, in the Quick Find box, enter Metadata, and then select **Reports Metadata Bridge**.

In the History section, click the dropdown next to the semantic model, and select **View Generation Details**.

![Selecting the View Generation Details option in the History section of Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_view_gen_details.png)

The details page shows a summary of each calculated field, such as formula, source recipe, and migration status.

![Detail summary page showing all the details of calculated fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_view_gen_summary.png)

#### See Also

- [_Salesforce Help_: Review and Download Calculated Field Results](https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_review_calculated_field_results.htm&language=en_US)