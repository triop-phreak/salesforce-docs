---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241ee1d342a8158e64fdbaeec773ea1f20667805c9b9d59b8808cd7924bdbd15
title: Make Product Fields Searchable on Product Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_or_remove_product_fields_to_search_for_on_product_grid_add_fixed_products_applies_to_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_or_remove_product_fields_to_search_for_on_product_grid_add_fixed_products_applies_to_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3502ea8fdd394aa7a32f3b5a6b846ef0c7b1de5ed4dad154dfe27af5d75e071a
description: Make Product fields available in the Add Fixed Products section of the Manage Products page so that you can use the Search By feature to search for Product fields.
products:
  - Consumer Goods
release: "264"
---
# Make Product Fields Searchable on Product Grid

Make Product fields available in the Add Fixed Products section of the Manage Products page so that you can use the Search By feature to search for Product fields.

### Required Editions

You can configure these Lightning web components:

- Promotion Card - Products
- Trade Planning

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

1. From Setup, go to Object Manager, and then find and select **Product**.
2. Click **Field Sets**, and then go to or create the cgcloud\_SearchByProductAttribute field set.
3. Add the Product fields that you want to make available for search to the field set.