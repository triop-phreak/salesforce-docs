---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7e057a9a2f3ef77b65817c145ae7804155c358c9161463144d8c8615fb67cdc
title: Use CRM Analytics Datasets in Data 360 (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_bi_integrate_wdc_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_wdc_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6005047c643cf772889c03544aedec3766cf8121175a26a06a97db29fb8bc22b
description: "Take advantage of the latest Data 360 features while retaining the functionality of CRM Analytics recipes. Write and schedule your custom CRM Analytics recipes to output your transformed data directly to Data 360 data lake objects (DLO). Then you can use your CRM Analytics data to create calculated insights, semantic models, and Data 360 reports and dashboards. This feature, now generally available, includes a change since the last release: Users can now select a category on the DLO."
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use CRM Analytics Datasets in Data 360 (Generally Available)

Take advantage of the latest Data 360 features while retaining the functionality of CRM Analytics recipes. Write and schedule your custom CRM Analytics recipes to output your transformed data directly to Data 360 data lake objects (DLO). Then you can use your CRM Analytics data to create calculated insights, semantic models, and Data 360 reports and dashboards. This feature, now generally available, includes a change since the last release: Users can now select a category on the DLO.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics and Data 360 are available for an extra cost in Enterprise, Performance, and Unlimited editions.

**Why:** For example, prevent churn with a DLO built from your transformed CRM Analytics recipe that calculates a Churn Risk Score for each customer. Calculate the score from factors like case escalations and declining purchases, and add it to the unified profile. Then, create a high-risk customer segment in Data 360 to start a Marketing Cloud retention journey.

**How:** From Setup, in the Quick Find box, enter and select Analytics, then select **Settings**. Select **Enable CRM Analytics recipe to write output dataset to Data Cloud** and then save your changes.

In Data Manager, in the recipe editor, specify **Data Cloud** as the Write To value in your output node.

![The Data Cloud option for a recipe output note.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_bi_integrate_write_to_data_cloud.png)

#### See Also

- [_Salesforce Help_: Write Recipe Output to Data 360](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&language=en_US)