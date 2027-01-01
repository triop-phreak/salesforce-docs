---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39cc278e907b086af28989918d3f0d3c30f75b2d2cb8e25913f5998ab375423b
title: Assign the FSC Insurance Permission Set License to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_assign_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_assign_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2289f62a2bacd7190503ec2e54b56abd05f584d4448e5c89967e96446ee2ea61
description: To access insurance objects and features, users need the FSC Insurance permission set license.
products:
  - Financial Services
release: "264"
---
# Assign the FSC Insurance Permission Set License to Users

To access insurance objects and features, users need the FSC Insurance permission set license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the user that you want to give permissions to.
3. Under Permission Set Assignments, click **Edit Assignments**.
4. Under Available Permission Sets, select **FSC Insurance**, and then click **Add**.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Assigning the FSC Insurance permission set automatically assigns the user an FSC Insurance permission set license. However, assigning the permission set doesn’t give the user permissions on insurance objects. You give users create, read, edit, and delete permissions on the objects through user profiles or permission sets.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Your portal users can access insurance objects without requiring any additional permission set license. In your user profile, under General User Permissions, select **Access Insurance Objects**.

![General User Permissions on a Profile Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_access_objects.png)

However, to access insurance features, the portal users need the Financial Services Community permission set license.