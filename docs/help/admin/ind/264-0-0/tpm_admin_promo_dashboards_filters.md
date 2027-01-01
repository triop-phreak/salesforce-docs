---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e87736f4a561cd911f3e02277570fe0f7b62e44af5838c189672b652e69d5219
title: Promotion Filter Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_promo_dashboards_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_promo_dashboards_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbc9423bc4d110621abca9c789af5d269d2cdf2e9ff129da91094f9c9f9c350d
description: Add promotion filter variables to your TPM Promotion Analytics Dashboard to view the data displayed on your page while you’re editing a promotion.
products:
  - Consumer Goods
release: "264"
---
# Promotion Filter Variables

Add promotion filter variables to your TPM Promotion Analytics Dashboard to view the data displayed on your page while you’re editing a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

To reference and display the data available on your promotion page while editing a promotion or tactic, add a "$" before the promotion or tactic attribute in the filter string. In this example, "$Name" references the Name field of the account sObject currently viewed in your promotion.

```markup
{"datasets": {
    "account":[
        {
        "fields":["Name"], 
        "filter": {
            "operator": "matches", 
            "values":["$Name"]
            }
        }
        ]
  }
}
```

You can also use these variables to reference other promotion-related data.

 
| Variable | Values Referenced |
| --- | --- |
| $selectedTactic | All sObject fields for the selected tactic. |
| $effectiveCategories | A list of Product2 IDs representing the Categories of the currently promoted products. |
| $effectiveBrands | A list of Product2 IDs representing the Brands of the currently promoted products. |
| $tactics | For each tactic record field, a list of all the values present in all tactics of the promotion. |
| $activeTactics | For each included tactic record field, a list of all the values present in all tactics of the promotion. |
| $tacticFunds | For each Tactic Fund record field, a list of all the values present in all tactic funds of the promotion. |
| $categories | A list of Product2 IDs representing the available categories of the promotion. |
| $subAccounts | A list of Account External IDs representing the subaccounts of the promotion. |
| $participatingCustomers | A list of Account External IDs representing the participating customers of the promotion. |