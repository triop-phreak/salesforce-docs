---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 150075d2a9eb9c75cba720bd07c258863e6ca2328c33a109262b6b4a511b8bc2
title: Bill for Multiple Terms in a Billing Period
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_multiple_term_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_multiple_term_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c270da3fd6fb99bb8ed7a0d5acd90fd3eaf7ec5a7017a7ce435d26da7f945944
description: Your sales reps can now set up flexible terms for billing subscriptions whether it’s every three weeks, every five months, or every two years. For example, to bill a subscription every three months, your sales reps can set the billing frequency to monthly and billing term to 3 on the order product. Billing automatically calculates the correct amount for the combined period and sets the next billing date accordingly.
products:
  - Revenue Cloud
release: "264"
---
# Bill for Multiple Terms in a Billing Period

Your sales reps can now set up flexible terms for billing subscriptions whether it’s every three weeks, every five months, or every two years. For example, to bill a subscription every three months, your sales reps can set the billing frequency to monthly and billing term to 3 on the order product. Billing automatically calculates the correct amount for the combined period and sets the next billing date accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For orgs created in or upgraded to Winter ’27, perform a one-time task of adding the Billing Term Unit field on the Asset Action Source, Order Product, and Quote Line Item page layouts.

Sometimes a customer prefers to be billed for several periods at once, or you want to reduce the number of invoices that you generate. You can set how many billing term units to combine into a single billing period. When you combine multiple terms, Billing generates one billing period item for the combined period and adds one invoice line to the invoice, instead of a separate billing period item and invoice line for each period.

For example, for a monthly billing term unit and a billing term of 3, Billing combines 3 months into one billing period, generates one billing period item that covers all 3 months, and adds a single line to the invoice for that period. The billing period amount equals the unit price multiplied by the quantity and by the number of combined periods.

You can set the billing term on the order product or quote line item. Its default value is 1, which bills each period separately. However, to bill for multiple terms, you can enter a higher value up to 1,200, to combine that number of billing term units into one billing period. For both termed and evergreen products, you can combine multiple terms with weekly, monthly, quarterly, semiannual, and annual billing frequencies. For products that use the one-time selling model, leave the billing term blank or set it to 1.