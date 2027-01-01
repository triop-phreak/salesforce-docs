---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c10384fa97244ae66157018b86367a51f63ca4fbf7f11a19ac6620cc810ac4
title: View Your Intelligent App Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/view_intell_apps_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.view_intell_apps_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ba7f90389758eda4841b29b11daadd15d009827a8e170ca719e06f681694854
description: You can see and explore the resources your Intelligent App installs. The resources can include Einstein Studio models, CRM Analytics dashboards, recipes, and datasets, and Data 360 transforms and data model objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View Your Intelligent App Resources

You can see and explore the resources your Intelligent App installs. The resources can include Einstein Studio models, CRM Analytics dashboards, recipes, and datasets, and Data 360 transforms and data model objects.

When the app instance has installed successfully, all the resources are available on this tab.

1. From Setup, select your app instance and click **Resources**.
    
    ![The Resources tab on the app setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/intell_app_hub_resources.png)
2. To view visualization resources, click **Analytics**.
    
    The list includes CRM Analytics dashboards, components, and lenses.
3. To view predictive model resources, click **Intelligence**.
    
    The list includes Einstein Studio and Einstein Discovery models.
4. To view data sources, click **Data**.
    
    The list includes Data 360 data model objects (DMO) and calculated insights, and CRM Analytics datasets.
5. To view data transformations, click **Transformations**.
    
    The list includes Data 360 data transforms and CRM Analytics recipes.

When you select a resource in any section, it opens in its respective tool for detailed inspection. Each resource displays details such as name, last modified on, and last modified by.

The sections are empty if the app fails installation or if the app doesn’t include any resources for the section type.