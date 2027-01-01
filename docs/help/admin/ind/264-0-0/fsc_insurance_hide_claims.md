---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1092da4bde06e3175f9ff01f1160464ab2c99275fa25b43a88ca580fe41f216
title: Hide Policies’ Related Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_hide_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_hide_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df6b3f0daf3b78d74f34d566d00412380b2ced7385635b6713061704de14841f
description: Hide the claims list for policies that you don’t want to show or when you don’t have the data. For example, you can have two instances of the Policy component on the policyholder record page—one for your policies and another for your competitors' policies. Hide the claims list for competitors’ policies because it’s not relevant for your agents.
products:
  - Financial Services
release: "264"
---
# Hide Policies’ Related Claims

Hide the claims list for policies that you don’t want to show or when you don’t have the data. For example, you can have two instances of the Policy component on the policyholder record page—one for your policies and another for your competitors' policies. Hide the claims list for competitors’ policies because it’s not relevant for your agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On the account record page, from Setup, select **Edit Page**.
2. Click anywhere on the Policy component to select it.
3. In the properties pane, deselect **Show claims**.
    
    ![Image showing the Show claims option for the Policy component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_show_claims.png)
4. Save your changes.