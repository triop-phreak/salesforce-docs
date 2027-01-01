---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ccb959d0038ad0abc4ac5089a253205927266ffe501fe64e7927e8ca79357ca
title: Revenue | Add Quote Line Item to Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_rev_cloud_add_quotelineitems_to_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_add_quotelineitems_to_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6706b4de37b0786eaebfba011be486fdc7b9f6619539367f8a15e73e5e02175a
description: Creates a line item record and adds it to a Revenue Cloud quote.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Add Quote Line Item to Quote

Creates a line item record and adds it to a Revenue Cloud quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d63696e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63696e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d63696e67 d63696e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">AddQuoteLineItem</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Add Quote Line Item to Quote</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue</a></td></tr></tbody></table>

## Guidelines and Considerations

- You can add one-time, term-defined, and evergreen products to quotes. Add one-time products without a start date, but include a start date when adding evergreen products.
- The products specified in the request must be associated with a default product selling option.
- Before adding a product to a quote, the agent retrieves the product's default selling model and asks for your confirmation.
- If you don't specify a price book in the opportunity record, the agent uses the standard price book.
- You can't configure a product by using the agent. After the agent adds a product to a quote, open the quote and then configure the product.
- The action doesn't support numbers that are formatted with delimiters. For example, in the US, the maximum product quantity that the agent can enter is 999 units. If you add 1,000 units, the agent throws an error.
- The agent can add up to 10 products at a time to a quote.
- The agent can't add products in partial quantities.