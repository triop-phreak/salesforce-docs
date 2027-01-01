---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1925e5f24fa8135512a5194d2e5de3292b1382bf4fb82cc38707057b17e1ef1e
title: Deploy Case Milestone Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_deploy_case_milestone_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_deploy_case_milestone_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267b5eb2d9aa4aa068ce0762ead554e8a4838533db714e9f56d3a09d43e88dfd
description: If Entitlement Management is enabled for your org, deploy the Case Milestone objects from the Service file-based data bundle. These objects provide the data required by the SLA Performance dashboard.
products:
  - Service Cloud
release: "264"
---
# Deploy Case Milestone Data

If Entitlement Management is enabled for your org, deploy the Case Milestone objects from the Service file-based data bundle. These objects provide the data required by the SLA Performance dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Make sure that you have version 4.1 or later of the C360 (Customer 360) semantic model.

1. From the App Launcher, open **Data Cloud**.
2. Go to the **Data Streams** tab and click **New**.
3. Select the **Salesforce CRM** connector and click **Next**.
4. Select the connected Salesforce org.
5. Select **View Bundles**.
6. Locate the bundles named Service.
7. Select the file-based Service bundle.
    
    Don’t select the other Service bundle, which currently contains 23 objects.
8. In **Bundle Details**, verify that the selected bundle includes these objects.
    
    - CaseMilestone
    - MilestoneType
9. Select **CaseMilestone** and **MilestoneType**, and click **Next**.
10. Select the same data space that Service Insights uses.
11. Review the objects and mappings, and click **Deploy**.
12. Wait until both data streams show an Active status.
13. Verify that these data model objects (DMOs) contain data.
    
    - CaseMilestone\_\_dlm
    - CaseMilestoneType\_\_dlm
14. Return to the Service Insights setup page and refresh the page.