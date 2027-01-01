---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97bd6547b9cd104621e37bd894b5a394427e4f937c50332c559b136ada313e83
title: Grant Users Access to the Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_portal_grant_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_portal_grant_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 537faf064d8475b6485ae83705bed3375fbc2835482078b432784012c8eda9c8
description: To access the features available in the portal, users need the Financial Services Community User permission set.
products:
  - Financial Services
release: "264"
---
# Grant Users Access to the Portal

To access the features available in the portal, users need the Financial Services Community User permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the user that you want to give permissions to.
3. Under Permission Set Assignments, click **Edit Assignments**.
4. Under Available Permission Sets, select **Financial Services Community User**, and then click **Add**.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Assigning the Financial Services Community User permission set automatically assigns the user a Financial Services Community permission set license. The permission set also grants the user access to the objects and components in the portal. However, it doesn’t give any permissions on the objects. You give users create, read, edit, and delete permissions on the objects through user profiles or permission sets.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
    
    Tip The default profiles in the Financial Services Cloud don’t have permissions on the insurance objects. To use these profiles for portal users, grant them create, read, edit, and delete permissions on the insurance objects.