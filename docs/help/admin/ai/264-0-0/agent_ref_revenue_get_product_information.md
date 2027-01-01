---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a22c06302d82e0f6081e1ca47eb89e736c6bf2c329d33300ed2fe1dbb831615
title: Revenue | Get Product Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_get_product_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_product_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5b7fc790e544663df82810a90c133eca4fd129e4faf9d36ec254bdea37d302
description: Retrieves detailed information about specific products.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Get Product Information

Retrieves detailed information about specific products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165986e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165986e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d165986e67 d165986e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">GetProductInformation</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get Product Information</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Input

- Product IDs - A list of 18-character product record IDs used to retrieve product details.
- Price Book ID - The price book ID used to price the products.

Output

- Product Details - A structured record of product details for the specified product IDs, including pricing when a Price Book ID is provided.
- Product Selling Model IDs - The product selling model IDs for the returned products, used by subsequent agent actions.
- Product Prices - The price lines for the returned products.
- Is Success - Indicates whether the action succeeded.
- Error Message - The error message if the action fails.