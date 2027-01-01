---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1789b0b7a692c9090c8edea3d8e047eabff138994a8abe2810b5783ae26b84d6
title: Explore Service Intelligence Data in Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_tableau.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_tableau.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c2511497626a954b1b17273824ecc7cdd3cd27fd795a9db3257b659a7f38944
description: The Service Intelligence dashboards contain rich data. But if you want a deeper dive into your data or to create your own visualizations, you can do so in Tableau.
products:
  - Service Cloud
release: "264"
---
# Explore Service Intelligence Data in Tableau

The Service Intelligence dashboards contain rich data. But if you want a deeper dive into your data or to create your own visualizations, you can do so in Tableau.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Unlock Hidden Insights with Tableau

With Service Intelligence and Tableau, you can:

- Connect Tableau to Service Intelligence data model objects using the built-in **Explore in Tableau** option in your dashboards.
- Analyze your data in near real-time with a live connection to Data 360.
- Publish new analyses to Tableau Cloud to share with your colleagues.

## Data 360 Requirements and Considerations

To use Tableau with Service Intelligence data, the following Data 360 requirements must be met:

- You must have read permissions for the dataspace definition (Located in Object settings **\>** DataSpaceDefinition):
    
    ```
    entityPermission.DataSpaceDefinition.Read
    ```
- You must have access to Data 360 (Located in Permission Set **\>** System Permissions):
    
    ```
    Allows user access Data 360
    ```

## Tableau Requirements and Considerations

To use Tableau with Service Intelligence data, the following Tableau requirements must be met:

- The Tableau user must have at least an Explorer license. If the user wants to publish to other Tableau users, they must also have an Explorer (can publish) site role.
- To access the DMO, Tableau verifies that you have permissions to view the data.
- The query must exclusively reference objects that come from the DMO.

## View Service Intelligence Data in Tableau

To view Service Intelligence Data in Tableau, click **Explore in Tableau** from the dashboard component you want to explore in Tableau.

![Shows the Explore in Tableau button on a dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_intelligence/serv_intel_tableau_view.png)

When you click **Explore in Tableau**, you sign into the Tableau Cloud site and authenticate to the data source. Tableau Cloud opens the web authoring experience populated with your data source, which allows you to explore your Service Intelligence data.

![Shows the Explore in Tableau button on a dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_intelligence/serv_intel_tableau_instance.png)

For details about how to explore data in Tableau, see [Creators: Get Started with Web Authoring](https://help.tableau.com/current/pro/desktop/en-us/getstarted_web_authoring.htm).