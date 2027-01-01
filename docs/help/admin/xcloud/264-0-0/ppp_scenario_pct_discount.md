---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d422cc73afe22e907d4647ba20ffc4d68ab8a65656170ba4b2448956ea16a88
title: Apply a Percentage Discount to a Previously Calculated Price
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_scenario_pct_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_scenario_pct_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79b0f815da01cf8ea85959cc8ab34cd7d52bbd13066cdd8082ad7e04003689b5
description: Calculate a discount against the result of a prior pricing step, instead of against the raw order value.
products:
  - Manufacturing
release: "264"
---
# Apply a Percentage Discount to a Previously Calculated Price

Calculate a discount against the result of a prior pricing step, instead of against the raw order value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

Let's consider a scenario where Acme Fabrication, in addition to its $95 negotiated price from the previous scenario, qualifies for an extra 10% volume discount. The discount must apply to the $95 price already calculated for Acme Fabrication — not to the general $120 list price, and not to the raw order value.

1. Define the Discount Specification.
    1. See [Create a Pricing Specification](https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_specification.htm&release=264.0.0&type=5 "Define calculation behavior, rounding, and scale conditions for a pricing element.") for the create/activate procedure. Create a specification named "10% Volume Discount."
    2. Set **Meta Type** to Percentage, **Rounding** to Commercial Rounding, and **Decimal Places** to 2.
    3. Click **Save**, then **Activate**.
2. Add the Discount Step to the Calculation Schema.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-penny_perfect_pricing-264-0-0-production-enus/405f89f1-1dac-4672-9eac-ab700b9a1408/images/icon_note.png)
    
    Note To hold an intermediate result — for example, the lowest, highest, or summed value across several prior steps — so a later step can reference it, check the **Subtotal** checkbox on the referenced step, together with the Minimum, Maximum, or other reserved meta types.
    
    1. Open the Standard Pricing Procedure calculation schema from the previous scenario.
    2. Add a new Calculation Schema Step referencing the 10% Volume Discount specification, with **Position** = 20 and **Step Reference** = 10 — so the discount is calculated against step 10's result (Acme Fabrication's $95 price), not the raw order value.
    3. Click **Save**, then **Activate**.
3. Load the Discount Data.
    1. Using Data Loader, import an **External Pricing Key Value** record keyed to Acme Fabrication, with a Pricing Value of 10 (percent).
    2. Run the **External Pricing Key Value Consolidation** job. See [Load Pricing Data from a Backend ERP System](https://help.salesforce.com/s/articleView?id=xcloud.ppp_scenario_load_erp_data.htm&release=264.0.0&type=5 "Export pricing condition data from an ERP system and consolidate it for runtime pricing lookups — the load-and-consolidate procedure shared by the pricing scenarios in this section.") for the full job procedure.
4. Simulate the Price.
    1. Recalculate the price on Acme Fabrication's order from the previous scenario.
    2. On the **Pricing Details** tab, step 10 shows $95 (the negotiated price), step 20 shows the 10% discount with Step Reference = 10, and the Calculation Result for step 20 shows $85.50 — confirming the discount was applied to the $95 negotiated price rather than to the $120 list price.