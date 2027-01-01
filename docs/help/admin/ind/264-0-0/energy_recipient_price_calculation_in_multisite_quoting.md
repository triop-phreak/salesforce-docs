---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d12c4101c134106bc3c59bf568aae6e6c0cb51224ee0ef19798b4898c0ac010
title: Recipient Price Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_recipient_price_calculation_in_multisite_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_recipient_price_calculation_in_multisite_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f59172a5d9686a3217fabe060da72f4b069d33ea0d7d37a68ac622736ac9717f
description: Meet scale requirements and unblock your core multisite quoting journeys by calculating recipient-level prices in batches. The recipient-level pricing capability invokes the Configure API in batches instead of the Place Sales Transaction (PST) API directly. This batch processing helps you avoid platform guardrails and transaction limits.
products:
  - Energy and Utilities
release: "264"
---
# Recipient Price Calculation

Meet scale requirements and unblock your core multisite quoting journeys by calculating recipient-level prices in batches. The recipient-level pricing capability invokes the Configure API in batches instead of the Place Sales Transaction (PST) API directly. This batch processing helps you avoid platform guardrails and transaction limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The action creates a separate quote line recipient price record for each site in the group and calculates pricing based on the selected attributes and estimated consumption. The quantity and total price fields on the quote line item are updated with the aggregated values from all recipient-level calculations, while the unit price field is updated with the average of the prices calculated for each recipient.

This approach differs from the Split API approach, where recipient-level pricing was stored directly on the quote line item.

Here are some of the considerations for calculation of the recipient price.

- Because recipient-level information isn't propagated from quote to order records, you can't use this feature for scenarios that require order creation. It's intended for commodity products where the business flow completes at the energy service agreement stage.
- If the PST API is invoked after recipient prices are calculated, the computed prices are reset. This reset occurs because the PST API evaluates all line items and recalculates pricing during its execution, overwriting the batched values. Sales reps must re-run the Calculate Recipient Prices action whenever this occurs.

- **[Activate the Calculate Recipient Prices Flow](https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_calculate_recipient_prices_flow.htm&release=264.0.0&type=5)**  
    Make the recipient pricing flow available to your users by cloning and activating the provided template.
- **[Add the Calculate Recipient Prices Action to Quotes](https://help.salesforce.com/s/articleView?id=ind.energy_add_the_calculate_recipient_prices_action_to_quotes.htm&release=264.0.0&type=5)**  
    Help sales reps calculate recipient prices directly from a quote by adding your active flow as a quick action on the quote page layout.
- **[Update the Constraint Model](https://help.salesforce.com/s/articleView?id=ind.energy_update_the_constraint_model.htm&release=264.0.0&type=5)**  
    Support your core multisite quoting journeys by refreshing your CML code. Authenticate your Salesforce org and run the provided script to make sure your configurations are up to date.
- **[Activate the Setup Energy Agreement From Quote Flow](https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_setup_energy_agreement_from_quote_flow.htm&release=264.0.0&type=5)**  
    Enable users to seamlessly generate agreements by cloning and activating the managed-installed flow template.
- **[Add the Quote Recipient Prices Tab to the Quote Page](https://help.salesforce.com/s/articleView?id=ind.energy_add_the_quote_recipient_prices_tab_to_quote_page.htm&release=264.0.0&type=5)**  
    Give reps easy access to recipient pricing data by adding a custom tab directly to the quote Lightning record page.