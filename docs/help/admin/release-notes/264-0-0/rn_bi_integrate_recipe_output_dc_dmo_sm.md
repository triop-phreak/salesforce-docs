---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adcda2236099d0347d52cfd1e2cac01b84d1733e4540fc4ce63975e99cd05228
title: Automate Data 360 Object and Model Creation with CRM Analytics Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_integrate_recipe_output_dc_dmo_sm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_recipe_output_dc_dmo_sm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ed9b2b2df8a7c88eccbc7c24558a47ce4c2d852dc1c7863456eb9a22c3e9313
description: When a CRM Analytics recipe writes data to a data lake object (DLO) in Data 360, you can now choose to create a data model object (DMO) and a semantic model automatically. You no longer need to create and map each one by hand after the recipe runs. Your data is ready for analysis sooner, with less setup work.
products:
  - Cross Cloud
release: "264"
---
# Automate Data 360 Object and Model Creation with CRM Analytics Recipes

When a CRM Analytics recipe writes data to a data lake object (DLO) in Data 360, you can now choose to create a data model object (DMO) and a semantic model automatically. You no longer need to create and map each one by hand after the recipe runs. Your data is ready for analysis sooner, with less setup work.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** From Setup, in the **Quick Find** box, enter Analytics, select **Analytics**, and then **Settings**. To enable DMO creation, select **Enable CRM Analytics recipe to create data model objects when writing to Data 360**. To enable semantic model creation, select **Enable CRM Analytics recipe to create semantic models when writing to Data 360**.

In the CRM Analytics recipe editor, when creating your output node, select **Data Cloud** as the **Write To** option. Enter the DLO information, then select **Create Data Model Object (DMO)** and **Create Semantic Data Model (SDM)**.

![Output node configuration page showing DMO and semantic model options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_integrate_recipe_output_dc_dmo_sm.png)

#### See Also

- [_Salesforce Help_: Write Recipe Output to Data 360](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&language=en_US)