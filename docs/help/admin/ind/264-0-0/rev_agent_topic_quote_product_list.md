---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd451c54b99c46302ced96df79e7711fab51ff18ad9377d08c5fcc3837e0ca80
title: "Subagent: Quote Product List"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_quote_product_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_product_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7af36cdd026d9528ef57cbbb14087a02a72013129908690dcf3a6bb54ee48bbc
description: Help users retrieve a list of unique products tied to a resolved quote.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Quote Product List

Help users retrieve a list of unique products tied to a resolved quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">QuoteProductList</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Actions Engaged | Agent Response |
| --- | --- | --- |
| "Show all products for the Laptop Quote." | Query Records | The agent queries the quote's line items and returns the list of uniqure products on it. |
| "What products are on this quote?" | Query Records | The agent queries the quote's line items and returns the list of unique products on it. |