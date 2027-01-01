---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5a2f386f3603c3cfc75ae8254bfdc3594435df9e0d89f14c29190fcc0f46df6
title: Update the Data Cloud Salesforce Connector Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_update_data_cloud_connector_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_update_data_cloud_connector_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e14c3b1a0cda1729abe5846888815aeec87d788e883563c4ca75700f104aa4
description: Update the Data Cloud Salesforce Permission Set to enable Service object settings and system permissions.
products:
  - Service Cloud
release: "264"
---
# Update the Data Cloud Salesforce Connector Permission Set

Update the Data Cloud Salesforce Permission Set to enable Service object settings and system permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The Service object settings and system permissions may already be enabled, making these steps a checklist to ensure the Data Cloud Salesforce Connector is set up correctly.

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