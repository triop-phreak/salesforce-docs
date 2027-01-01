---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d02e12ade3a878449746e8879f7581c26dcfb8b02327c919defe22a2389df867
title: Media | Get Media Products Based on Targeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_media_get_products_by_targeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_products_by_targeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 766f77292adef358b28f91e8f5950ce9683a1381702ca71c18573a679754e283
description: Gets a list of media products that are part of a price book and match a targeting criteria. The targeting criteria can include a list of targeting values. If users aren't sure about the products they are looking for, they can expand their search criteria by providing a list of targeting categories and segments.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Media | Get Media Products Based on Targeting

Gets a list of media products that are part of a price book and match a targeting criteria. The targeting criteria can include a list of targeting values. If users aren't sure about the products they are looking for, they can expand their search criteria by providing a list of targeting categories and segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>r Editions with the Agentforce for Media add-on or included in Agentforce 1 Media Edition. Requires each user to have the Agentforce for Media add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27338e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27338e70 ">To run flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27338e70 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27338e70 ">To get media products based on targeting criteria:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27338e70 ">Media Cloud Base User permission set</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d27338e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">GetMediaProductsBasedOnTargeting</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get Media Products (media_opp_flows__GetMediaProducts)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products.htm&amp;language=en_US" target="_blank">Ad Products and Services in Advertising Sales
                  Management</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing_create.htm&amp;language=en_US" target="_blank">Configure Ad Product and Service
                  Prices</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting.htm&amp;language=en_US" target="_blank">Configure Your Audience Targeting Options in
                  Advertising Sales Management</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Guidelines and Considerations

- If a user provides the name of price book that isn't available, the action can't find products.
- If the user provides a list of targeting values, targeting segments, and targeting categories, the action retrieves products that exact match either of the values, segments, and categories.
- If a user provides a targeting value, the action retrieves a list of products associated with the targeting value through Ad Target Segment Value records.
- If a user provides a targeting category or targeting segment, the action retrieves a list of products associated with the targeting category or targeting segment through Ad Target Category and Ad Target Category Segment records.

#### See Also

- [Agentforce for Media](https://help.salesforce.com/s/articleView?id=ind.media_agentforce.htm&language=en_US)