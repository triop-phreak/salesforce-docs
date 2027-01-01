---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 655e287cca14c8540142fcebb440325579529813582cbe0bcb4203c7ffdbdab1
title: Review and Download Calculated Field Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_review_download_calculated_field_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_review_download_calculated_field_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5a1eab34b66e3302f449e032fdbe382a93b09cd864872a807421459af8f059b
description: Review the calculated field results for a semantic model that you generated with the CRM Analytics Metadata Bridge. Use the results to correct failed formulas, or download them to share with the source owner.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Review and Download Calculated Field Results

Review the calculated field results for a semantic model that you generated with the CRM Analytics Metadata Bridge. Use the results to correct failed formulas, or download them to share with the source owner.

1. From Setup, in the Quick Find box, enter Metadata, and then select **CRM Analytics Metadata Bridge**.
2. In the History section, click the dropdown next to the semantic model, and then select **View Generation Details**.
    
    ![Selecting the View Generation Details option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_view_gen_details.png)
3. Review the formula, source recipe, migration status, and other details of each calculated field. For calculated fields that failed to migrate, the Notes column shows the reason for the error.
    
    ![Generation summary page showing the details of calculated fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_view_gen_summary.png)
4. To correct failed formulas in the semantic model editor, click **View Semantic Model**. Or, you can also download the result as a CSV file and share it with the recipe owner.

For more information on how recipe buckets are translated to calculated field formulas, see [CRM Analytics Recipe Buckets as Calculated Fields](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_buckets_as_calculated_fields.htm&release=264.0.0&type=5 "When you generate a semantic model, the CRM Analytics Metadata Bridge converts recipe bucket transformations into calculated fields. Discover supported bucket types and how the system handles ranges, dates, and null values.").

- **[CRM Analytics Recipe Buckets as Calculated Fields](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_buckets_as_calculated_fields.htm&release=264.0.0&type=5)**  
    When you generate a semantic model, the CRM Analytics Metadata Bridge converts recipe bucket transformations into calculated fields. Discover supported bucket types and how the system handles ranges, dates, and null values.