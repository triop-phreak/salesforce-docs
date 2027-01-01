---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe8785ab5583a690e834e0ce5b85df9fcbca6d9c0d78dda6ec2e7833b743cba
title: Limits Framework in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_limits_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_limits_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0197b341e038dcdde84056026e1ed5ee2d7f98a191103c41e75942c9d2e7140c
description: To handle high-volume, concurrent events, Loyalty Management provides a framework for enforcing limits on points and vouchers.
products:
  - Loyalty Management
release: "264"
---
# Limits Framework in Loyalty Management

To handle high-volume, concurrent events, Loyalty Management provides a framework for enforcing limits on points and vouchers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

Loyalty Management uses the limit framework when you set promotion-level limits on points and vouchers for:

- Record-based promotions
- Accrual Events quick promotion

Loyalty Management uses these objects to store the limits:

- **Promotion Limit:** Stores the promotion-level limits.
- **Promotion Limit Usage:** Stores the current usage of promotion-level limits.

Every 30 minutes, the framework updates point and voucher limit usage records with actual usage.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The framework automatically extends and uses the ConsumptionThresholdContext standard context definition. Don't modify or disable the extended context definition.

The framework enforces the limits when you use the [Transaction Journal Execution API](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_run_pricing_transaction_journal_api.htm&type=5&language=en_US).

Customer-level limits aren't enforced by the framework. Enforce them by using the [Eligible Promotions List (POST)](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-eligible-promotions.html) API