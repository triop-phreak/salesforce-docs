---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02f1893741fae968479036e8bf064f2472873fc5d721595bd81bd7ac4c223993
title: Add Insurance Policy Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_add_insurance_policy_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_add_insurance_policy_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e123f99c6bf92370806de6272f3866de4966e0d0754b31a80265bb10da4200
description: Use Lightning App Builder to add the Insurance Policy Lightning web component and configure its settings.
products:
  - Insurance
release: "264"
---
# Add Insurance Policy Lightning Web Component

Use Lightning App Builder to add the Insurance Policy Lightning web component and configure its settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Insurance Policy Lightning web component data grid includes these default columns: Policy Line Item, Effective dates, Product, Total Standard Amount, Total Term Amount, Standard Tax, and Term Tax

1. On the Insurance Policy record page, from Setup, select **Edit Page**.
2. Add a new custom tab and give your tab a unique, descriptive label.
3. In Lightning App Builder, drag the Insurance Policy component onto the new tab in the page layout.
4. To configure the component, select it on the canvas.
5. Select the **Show side panel when the user selects a policy line item**.
    
    This setting is selected by default. If you disable this setting, the side panel doesn't appear when a user selects a policy line item. Instead, the user is redirected to the line item record page.
6. Select the side panel fields for Insurance Policy, Policy Asset, Policy Coverage, and Policy Participant.
    
    You can choose from both standard and custom fields for each policy line item. By default, users see predefined fields. If you configure or modify the side panel fields, your selected fields replace the predefined fields.