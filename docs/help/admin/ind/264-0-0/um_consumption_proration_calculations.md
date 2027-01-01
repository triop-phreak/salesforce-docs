---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5cff95b91764773fcd3b3a75115a63160f5bae6c798aab8b40d6f8a0d1017ff
title: Consumption Proration Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_consumption_proration_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_consumption_proration_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f22ddf680bae5d6dd2faff582535975b17758ffec2acbd746c8d89913a8b583e
description: Proration is used to ensure that customers are only billed or granted resources for the fraction of a billing period that a product was active. Consumption Management uses a proration engine that performs the calculation and provides accurate billing.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Proration Calculations

Proration is used to ensure that customers are only billed or granted resources for the fraction of a billing period that a product was active. Consumption Management uses a proration engine that performs the calculation and provides accurate billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

Consumption is prorated when either grants are added or rates are updated between the billing cycles.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Mid-Cycle Grant Amendments

  
| Scenario | Proration calculation | Result |
| --- | --- | --- |
| A customer purchases an anchor plan starting July 20 that grants them 4,000 text messages per month. The initial child bucket is created with a validity of July 20 to August 19, containing 4,000 texts. On August 3, the customer decided to amend the quote to purchase an additional quantity of the product. | Instead of granting the complete 4,000 texts for the new purchase, the proration engine cuts the original transaction's validity and creates a child bucket effective from August 3 to August 20. The new bucket is only active for 16 days of the billing cycle and therefore, the system's proration engine calculates a prorated balance of 2,193 text messages. | When the customer consumes texts between August 3 and August 20, Consumption Management draws down from a pooled total balance that includes the prorated 2,193 messages. |

Mid-Cycle Rate Amendments

  
| Scenario | Proration calculation | Result |
| --- | --- | --- |
| A customer is consuming an active plan that’s valid from Jan 1 to Jan 31. In the middle of a customer’s billing period, a sales rep overrides and amends the negotiated rate of a resource from $10 to $9. | The proration engine splits the consumption for the different rate durations. Consumed units logged before Jan 15 are aggregated and rated at the $10 rate, while usage logged after the amendment date is aggregated separately and rated at the new $9 rate. | Consumption Management generates two separate Liability Summary rows for the split periods, ensuring the total invoice accurately reflects the prorated mid-cycle rate change. |