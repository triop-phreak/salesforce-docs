---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edd99bbd5c2bac7d56af29a19a811b99f111eb22148efc85bddef0ab0d2b667d
title: Assign Lightning Pages to Display Financial Services Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e49251ada9f6e2863275dc59e0d6c2e799a0ee29803a92ad94ddfa3d812e8580
description: You can assign different Lightning pages to the various Financial Services apps to display specific account record types. You can also choose which profiles can access the page. The two-column page layout is ideal for the Retail Banking app, the one-column layout is best suited to the Retail Banking Console, and the three-column suits both apps.
products:
  - Financial Services
release: "264"
---
# Assign Lightning Pages to Display Financial Services Data

You can assign different Lightning pages to the various Financial Services apps to display specific account record types. You can also choose which profiles can access the page. The two-column page layout is ideal for the Retail Banking app, the one-column layout is best suited to the Retail Banking Console, and the three-column suits both apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **View** next to the Lightning Page you want to assign, as shown in the table.
3. Click **Activation**.
4. Click the **App, Record Type, and Profile** tab.
5. Click **Assign to Apps, Record Types, and Profiles**.
6. Select the apps, and click **Next**.
7. Select the record type, and click **Next**.
8. Select the profiles, and click **Next**.
9. Review and save your assignments.
    
       
    | Lightning Page Name | App | Record Type | Profile |
    | --- | --- | --- | --- |
    | Client Record Page | Wealth Management | Individual | Advisor, System Admin |
    | Client Record Page | Wealth Management | Household | Advisor, System Admin |
    | Banking Business Account Page | Retail Banking, Retail Banking Console | Business | Advisor, Personal Banker, System Admin |
    | Banking Business Contact Page | Retail Banking, Retail Banking Console | Business | Advisor, Personal Banker, System Admin |
    | Banking Household Page - One Column | Retail Banking Console | Household | Advisor, Personal Banker, System Admin |
    | Banking Household Page - Two Column | Retail Banking | Household | Advisor, Personal Banker, System Admin |
    | Banking Individual Page - One Column | Retail Banking Console | Individual | Advisor, Personal Banker, System Admin |
    | Banking Individual Page - Two Column | Retail Banking | Individual | Advisor, Personal Banker, System Admin |