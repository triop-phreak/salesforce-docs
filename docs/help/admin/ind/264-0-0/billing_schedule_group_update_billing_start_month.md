---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70c91282019b052d4b5a978987c03ebc25eeb3c79f8991f4da24ee9cd5120749
title: Billing Start Month
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_group_update_billing_start_month.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_billing_start_month.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a0759d61d162db8a8b7e9bcb64fe4ae4a9a6084d266109e04abe439a1391c3b
description: The billing start month indicates the month when billing begins for an annual subscription. For example, if billing starts in January, the value is 1; if billing starts in June, the value is 6.
products:
  - Revenue Cloud
release: "264"
---
# Billing Start Month

The billing start month indicates the month when billing begins for an annual subscription. For example, if billing starts in January, the value is 1; if billing starts in June, the value is 6.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Eligibility Conditions for Updating Billing Start Month

The billing start month can be updated only if these conditions are met:

- The billing term unit of the billing schedule group must be Semi-Annual or Quarter.
- The billing method of the billing schedule group can't be Usage.