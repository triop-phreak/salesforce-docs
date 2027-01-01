---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2acc5ea0f67664511599dc95df7a675784c3ac07c5cc5d20c62f8dc81f7f90d3
title: Set the Trigger Item Frequency Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_trigger_item_frequency_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_item_frequency_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6804f476b178bbc87bbecbf598d575b10f201c12f928771d510de67f8ad2f664
description: Set how often a trigger item appears during a campaign at the item level.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Set the Trigger Item Frequency Filter

Set how often a trigger item appears during a campaign at the item level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42529e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42529e38 ">To edit catalog settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42529e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Settings** | **Catalog and Profile Objects**.
2. On the Settings page, select **Trigger Item Frequency Filter** and enter the time and day.
3. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

A customer shows interest in an out-of-stock product. When the item is back in stock, their viewing behavior triggers a campaign that puts them on a Journey Builder journey. Two days later, the product is out of stock again. Some time later, it’s back in stock. You use the Trigger Item Frequency Filter to prevent users from seeing multiple back-in-stock emails about the same product.