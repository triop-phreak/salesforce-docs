---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85d45871cc237fd1ed6ebe136133d32081d6d0701f79d14d20d74d53f471b61c
title: Assign CRM Analytics for Financial Services User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_enable_permissions_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_enable_permissions_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2957643f7717a7d25af8fe093c3254217c158fa1f61292c6766087af6bd2f68
description: Enable users to view CRM Analytics for Financial Services by assigning the relevant user permissions. You can assign the permissions using Permission Sets or Permission Set Group.
products:
  - Financial Services
release: "264"
---
# Assign CRM Analytics for Financial Services User Permissions

Enable users to view CRM Analytics for Financial Services by assigning the relevant user permissions. You can assign the permissions using Permission Sets or Permission Set Group.

Follow these steps to assign the users the **Permission Set** to add the relevant permissions set licenses.

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of the user to whom you want to assign permissions.
3. Click **Permission Set Assignments**, and then click **Edit Assignments**.
4. Select _both_ the CRM Analytics Plus User _and_ FSC Analytics User permission sets.
5. Click **Add**, then click **Save**.
6. Repeat these steps for all users who need to view CRM Analytics for Financial Services.

Follow these steps to assign the users the **Permission Set Group** for Financial Service Cloud Analytics to add the relevant permissions set licenses as a single bundle. 

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Click the name of the user to whom you want to assign permissions.
3. Click **Permission Set Group Assignments**, and then click **Edit Assignments**.
4. To assign the user permissions, select **FinanacialServicesAnalytics\_User\_PSG**.
5. Click **Add**, then click **Save**.

Once you assign the permission set group, the following permissions set licenses are added to the user profile: 

- CRM Analytics Plus
- Customer Experience Analytics
- Loyalty Analytics
- Financial Service Cloud Analytics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Salesforce recommends using permission set group to assign permissions as it provides role-based access control for managing user entitlements in Salesforce orgs.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)

Warning Users with the CRM Analytics Plus User permission set and Editor or Manager access to CRM Analytics apps can create, edit, and delete app assets.