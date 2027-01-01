---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b684153bfe9facaa7f64b181df115e0ad9abd13a3879bc44303a9b5b510668f
title: Insurance Product Configuration Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_config_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_config_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36d1bba44b9b72876456e64698e8a09c662381909bfd4d3aab06e493c5cc3dc8
description: Dynamically see how policy attribute changes affect the premium, enabling efficient, real-time quote generation. This component accepts multiple rating inputs and calls the Insurance Rating POST and PATCH APIs to update attribute values for specific coverages.
products:
  - Insurance
release: "264"
---
# Insurance Product Configuration Lightning Web Component

Dynamically see how policy attribute changes affect the premium, enabling efficient, real-time quote generation. This component accepts multiple rating inputs and calls the Insurance Rating POST and PATCH APIs to update attribute values for specific coverages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsurancePlatform and Omnistudio licenses</td></tr></tbody></table>

This component allows users to modify attributes for a selected product such as coverage limits, and immediately view updated pricing. When the user adjusts a value (such as changing a deductible), the component calls the Rating API by using `POST` or `PATCH` to re-rate the product, then shows the updated `NetUnitPrice` and Tax Amount in the Price Summary.

The following settings are available to manage the configuration state and API calls:

- `contextId`: The identifier for the current quote or transaction context required to update an existing quote.
- `ratingInputs`: The initial set of inputs defining the product configuration.
- `ratingOptions`: (Optional) Configuration for the pricing procedure and rule execution.
- `transactionType`: Specifies the business transaction type.

- **[Add Insurance Product Configuration Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup_add_product_config_lwc.htm&release=264.0.0&type=5)**  
    Use OmniScript Designer to add the Product Selection Lightning web component and configure its side panel settings.