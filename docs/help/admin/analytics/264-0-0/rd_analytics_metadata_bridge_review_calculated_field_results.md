---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bba54f9256204209a78944a9844dfb53d44b4282b442e31ac3e3d8a73a4ee68
title: Review and Download Calculated Field Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_review_calculated_field_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_review_calculated_field_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e67e3c1ccef4ae7763e5bb38175e57f74636b68b13ffce092d92b0c690bee50e
description: Review the calculated field results for a semantic model that you generated with the Reports Metadata Bridge. Use the results to correct failed formulas, or download them to share with the source owner.
products:
  - Cross Cloud
release: "264"
---
# Review and Download Calculated Field Results

Review the calculated field results for a semantic model that you generated with the Reports Metadata Bridge. Use the results to correct failed formulas, or download them to share with the source owner.

1. From Setup, in the Quick Find box, enter Metadata, and then select **Reports Metadata Bridge**.
2. In the History section, click the dropdown next to the semantic model, and then select **View Generation Details**.
    
    ![Selecting the View Generation Details in the History section of the Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_view_gen_details.png)
3. Review the formula, source recipe, migration status, and other details of each calculated field. For calculated fields that failed to migrate, the Notes column shows the reason for the error.
    
    ![Summary page in Reports Metadata Bridge showing details of calculated fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_gen_summary.png)
4. To correct failed formulas in the semantic model editor, click **View Semantic Model**. Or, you can also download the result as a CSV file and share it with the recipe owner.