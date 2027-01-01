---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b707145cf81f2b14f3ced775d617966b3b2809d318bdbae0010a693ac25d27b2
title: Insurance Product Selection Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_select_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_select_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4efc0e4e135819c8d81cd03522952a1618e2db888ce41b642ffc459e79ac640b
description: The Insurance Product Selection Lightning Web Component enables end users to effortlessly compare multiple rated insurance products and choose the optimal plan directly within a guided OmniScript flow.
products:
  - Insurance
release: "264"
---
# Insurance Product Selection Lightning Web Component

The Insurance Product Selection Lightning Web Component enables end users to effortlessly compare multiple rated insurance products and choose the optimal plan directly within a guided OmniScript flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsurancePlatform and Omnistudio licenses</td></tr></tbody></table>

Quickly compare up to three different root products side-by-side to understand variations in coverages and pricing. This component passes multiple rating inputs to the Insurance Rating API, which rates several root products and returns the calculated premiums and details. The UI displays product cards showing the Premium for each option, enabling the user to select one and proceed.

These properties are available to configure how the component interacts with the Rating API and displays data:

- `ratedProdDescriptions`: A user-defined map allowing you to provide specific descriptions for each rated root product displayed in the UI
- `ratingInputs`: The collection of user inputs and product codes to be rated
- `ratingOptions`: A map containing rating settings such as specific pricing procedures
- `rootProductCodes`: Multiple root products to use with one set of child inputs
- `transactionType`: The type of transaction, such as Endorsement or New Business

If you want to use the same child inputs on multiple root products, set those inputs to have `reusable=true`, and pass the root products in `rootProductCode`s instead of `ratingInputs`.

Here’s a sample payload with multiple roots:

```
{​
"ratingInputs": [{​
  "productCode": "auto",
  "instanceKeys":["Audi"], "reusable": true,
  "attributes": {​
    "autoValue": "20000",
    "autoAge": "5",
    }
  }],
"rootProductCodes": ["autoSilver", "autoPlatinum", "autoBronze", "autoGold"]
}
```

- **[Add Insurance Product Selection Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup_add_product_select_lwc.htm&release=264.0.0&type=5)**  
    Use Omnistudio Designer to add the Product Selection Lightning web component and configure its side panel settings.