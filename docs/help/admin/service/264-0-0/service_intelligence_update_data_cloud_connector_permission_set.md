---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a289a7cf1de00b96d2f8da8db3339a16d08dfd857e91cf5e0964427a61ee1715
title: Update the Data Cloud Salesforce Connector Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_update_data_cloud_connector_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_update_data_cloud_connector_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a675432c24dffb20f883d25b301f2e5666ce6667cbc97f9c50dca4c3fc7b51b
description: Update the Data Cloud Salesforce Permission Set to enable object settings and system permissions for Service Cloud.
products:
  - Service Cloud
release: "264"
---
# Update the Data Cloud Salesforce Connector Permission Set

Update the Data Cloud Salesforce Permission Set to enable object settings and system permissions for Service Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The following object settings and system permissions may already be enabled, making these steps a checklist to ensure the Data Cloud Salesforce Connector is set up correctly.

1. From Setup, in the Quick Find box, enter users, and then select **Permission Sets**.
2. Click **Data Cloud Salesforce Connector**.
3. Select **Object Settings**.
4. Click **Cases** and then click **Edit**.
5. For Business Hours and Closed When Created, select **Read Access** and save.
6. Click **Object Settings** and select **Survey Subjects**
7. Click **Edit**.
8. Under Object Permissions, select **View All Records**, and save.
9. Click **Permission Set Overview** and select **System Permissions**.
10. Click **Edit**, select **View Roles and Role Hierarchy**, and save.