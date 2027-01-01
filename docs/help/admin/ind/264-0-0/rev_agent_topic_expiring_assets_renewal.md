---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 188731f1d8ca134072e324996533f742bc2eb0db138c1d2c5ef9d5593d6b4ca9
title: "Subagent: Expiring Assets and Renewal"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_expiring_assets_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_expiring_assets_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a4020227da2a4f957227a4073c48a7c35e836b2eef780cf362f961d0a647a6d
description: Help users find renewal eligible assets on an account nearing their expiration date and generate renewal quotes for eligible assets.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Expiring Assets and Renewal

Help users find renewal eligible assets on an account nearing their expiration date and generate renewal quotes for eligible assets.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">Expiring AssetsRenewal</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_expiring_assets.htm&amp;language=en_US" target="_blank">Get Expiring Assets</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_create_renewal_quote.htm&amp;language=en_US" target="_blank">Create Renewal Quote</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

Considerations

- The agent cannot renew more than 1,000 assets in a single request.
- Assets that are part of a bundle cannot be renewed together in one combined renewal quote.

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Actions Engaged | Agent Response |
| --- | --- | --- |
| "Find Acme's account record." | Query Records | The agent queries for the account by name and returns the matching record. |
| "Look up the Acme account." | Query Records | The agent queries for the account by name and returns the matching record. |
| "Get all the expiring asset for Acme account" | Get Expiring Assets | The agent retrieves the account's assets with a lifecycle end date on or before the given date and returns the renewal-eligible asset IDs and total count. |
| "What assets are expiring for Acme in the next 30 days?" | Get Expiring Assets | The agent retrieves the account's assets with a lifecycle end date within the specified window and returns the renewal-eligible asset IDs and total count. |
| "Create renewal quote for expiring assets in next 60 days for Acme Account." | Create Renewal Quote | The agent creates a renewal quote from the account's assets expiring within 60 days and turns on revenue recommendation insights for the quote. |
| "Go ahead and create the renewal quote from those expiring assets." | Create Renewal Quote | The agent creates a renewal quote from the selected expiring assets and turns on revenue recommendation insights for the quote. |