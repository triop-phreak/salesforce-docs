---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd45fdab5fbd7e59098670f9f595b999d0380271cfcdd10a6f76bbf90f205b1c
title: Assign CRM Analytics for Financial Services Administrator Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_enable_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_enable_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983ddd89a03c23af6c99d1c5bc72888f0f4a5b0be9a16b67aa69ff77d2b0d43a
description: Enable administrators to create and manage CRM Analytics for Financial Services by assigning the relevant administrator permissions. You can assign administrator permissions using Permission Sets or Permission Set Group.
products:
  - Financial Services
release: "264"
---
# Assign CRM Analytics for Financial Services Administrator Permissions

Enable administrators to create and manage CRM Analytics for Financial Services by assigning the relevant administrator permissions. You can assign administrator permissions using Permission Sets or Permission Set Group.

Follow these steps to assign the administrators the **Permission Set** to add the relevant permissions set licenses.

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the username with the System Administrator profile.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select _both_ the CRM Analytics Plus Admin _and_ FSC Analytics Admin permission sets.
5. Click **Add**, then click **Save**.
6. Repeat these steps for all users who need to create and manage CRM Analytics for Financial Services.

Follow these steps to assign the administrators the **Permission Set Group** for Financial Service Cloud Analytics to add the relevant permissions set licenses as a single bundle. 

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of the user to whom you want to assign permissions.
3. Click **Permission Set Group Assignments**, and then click **Edit Assignments**.
4. To assign the admin permissions, select **FinanacialServicesAnalytics\_Admin\_PSG**.
5. Click **Add**, then click **Save**.

Once you assign the permission set group, the following permissions set licenses are added to the user profile: 

- CRM Analytics Plus
- Customer Experience Analytics
- Loyalty Analytics
- Financial Service Cloud Analytics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Salesforce recommends using permission set group to assign permissions as it provides role-based access control for managing user entitlements in Salesforce orgs.