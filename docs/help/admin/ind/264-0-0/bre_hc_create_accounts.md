---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08ef8645c80bf001c673bd582b5a0168f3166d938b7de1f67b67cce4ca720fee
title: Create Health Cloud Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_hc_create_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_hc_create_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97f3680d3627e870669c837646c35710c07a6472bc99314557f54e9676d88612
description: Before you set up Business Rules Engine features with Health Cloud, create a few accounts with sample data that you can use when you configure the scenario.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Health Cloud Accounts

Before you set up Business Rules Engine features with Health Cloud, create a few accounts with sample data that you can use when you configure the scenario.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Create a healthcare provider Payer account with these details. The Payer account type represents the healthcare providers.

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/resources-global/_corporate/images/app_launcher_icon.png)), find and select **Accounts**.
2. Click **New**.
3. Select the **Payer** account type.
4. Add these details.
    - Account Name: Cigna International
    - Phone: +1 868 7899 9090
    - Fax: +1 868 7899 9999
    - Website: https://www.cigna.com
    - Employees: 5000
    - Industry: Healthcare
    - Annual Revenue: 300000000000
    - Billing City: New Jersey
    - Billing Zip/Postal Code: 70854
    - Billing State/Province: New Jersey
    - Billing Country: United States
    - Shipping City: New Jersey
    - Shipping Zip/Postal Code: 78656
    - Shipping State/Province: New Jersey
    - Shipping Country: United States
5. Save your changes.
6. Similarly, create two Person accounts for Victor Kent and Steve Smith with these details. A person account record combines an account and a contact to represent a person without the need to relate that person to an organization.
    
    | Fields | Victor Kent | Steve Smith |
    | --- | --- | --- |
    | Salutation | Mr. | Mr. |
    | First Name | Victor | Steve |
    | Last Name | Kent | Smith |
    | Phone | +1 868 7899 9090 | +1 868 7899 7676 |
    | Fax | +1 868 7899 9094 | +1 868 7899 7777 |
    | Billing City | New York | New York |
    | Billing State/Province Code | New York | New York |
    | Shipping City | \- | New Jersey |
    | Shipping State/Province Code | \- | New Jersey |