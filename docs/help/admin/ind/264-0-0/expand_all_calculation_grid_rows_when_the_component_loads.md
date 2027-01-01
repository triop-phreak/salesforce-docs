---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92e1b88b822a878c4f3896c555ecc9530739ed9eebda2e3f8edd6ac69bcae5f4
title: Automatically Expand Calculation Grid Rows While a Component Loads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/expand_all_calculation_grid_rows_when_the_component_loads.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.expand_all_calculation_grid_rows_when_the_component_loads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045fae617a8a3ac6c6026efb6bf2c799c9a311ffb25dca2ac47c8f2a87e60746
description: Expand all rows on the grid up to the lowest level.
products:
  - Consumer Goods
release: "264"
---
# Automatically Expand Calculation Grid Rows While a Component Loads

Expand all rows on the grid up to the lowest level.

### Required Editions

You can configure these Lightning web components to expand automatically:

- Promotion Card - Volume Planning Grid
- Tactic Card - Spend Planning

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

1. From the App Launcher, find and select **Trade Promotion Management**.
2. Click **Advanced Promotion**, and then select a promotion.
3. Go to Setup and click **Edit Page**.
4. In Lightning Page Builder, click a component, and select **Expand all rows**.
    
    To enable this feature conditionally, use Lightning Page Builder Component Visibility Filter with multiple component instances shown conditionally based on User or Record fields.