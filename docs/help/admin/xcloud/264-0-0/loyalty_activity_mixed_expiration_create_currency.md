---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a14bef6b419731f282116542eaefea2a7ff984e9d41d4aa01b593b295d645acf
title: Create Activity-Based Currencies with Mixed-Expiration Subcurrencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_activity_mixed_expiration_create_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_activity_mixed_expiration_create_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe16de45072f8803437e3a74daaad75f00bfda63bfb95da2882363a45ddd633
description: Set up currencies and subcurrencies that use the Activity With Mixed Subtypes expiration model to control how points expire.
products:
  - Loyalty Management
release: "264"
---
# Create Activity-Based Currencies with Mixed-Expiration Subcurrencies

Set up currencies and subcurrencies that use the Activity With Mixed Subtypes expiration model to control how points expire.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

## Create a Currency

To use activity-based expiration for parent currency points while using fixed or activity-based expiration for subtypes, [create a loyalty program currency](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_program_currency.htm&type=5&language=en_US) with these values.

- Currency Type: Non-Qualifying
- Expiration Model: Activity With Mixed Subtypes

After you create the currency, create subtypes. For currencies with the Activity with Mixed Subtypes expiration model, you can credit and debit points only from subcurrencies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can't change the expiration model from Activity With Mixed Subcurrencies to any other expiration model, or vice versa.

## Create Currency Subtypes

Before you create subcurrencies, review these considerations.

- When you create activity-based subcurrencies, they inherit the expiration configuration of the parent currency.
- When you create fixed duration subtypes, specify values for expiration period, expiration period unit, and expiration extension. See [Create a Loyalty Program Currency](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_program_currency.htm&type=5&language=en_US).
- Loyalty Management ignores Usage Priority values on subcurrencies during debit actions.

To learn how to create currency subtypes, see the Create Currency Subtypes section in [Enable Tracing and Create Currency Subtypes to Control Liability](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_currency_subtypes_control_liability.htm&type=5&language=en_US).