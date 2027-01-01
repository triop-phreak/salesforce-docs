---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af63bd68619b0b23157e003242f5f07b009e442cdb831a9bee6a84fd55dead8c
title: Considerations for Creating and Updating Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_guidelines_aloha.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_guidelines_aloha.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e26f6c7d3fae66c5c078386c8f409b1314a885c5ed9c42500986ef706cb5ef7
description: Review considerations for creating and updating opportunities.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Creating and Updating Opportunities

Review considerations for creating and updating opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: all editions for orgs created before Summer ’09</p>
            <p style="margin-bottom:0;">Available in:
              <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for orgs
              created in Summer ’09 and later
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Contacts and Contact Roles

- To relate an opportunity to an account or contact, you must have at least Read access to the account or contact.

## Divisions

- If your admin has enabled divisions, the division of a new opportunity is automatically set to the division of the related account.

## Forecasts

- In Professional, Enterprise, Unlimited, Performance, and Developer Editions, when you create an opportunity, by default the forecast category is applied that corresponds to the opportunity stage you assigned. Your Salesforce admin correlates opportunity stages and forecast categories when editing the Stage picklist values.
- If an opportunity is set to close in a given period, as determined by the Close Date, the opportunity is added to the forecast for that period, unless the forecast category is set to Omitted or you forecast by schedule or product date.

## Mobile Device Support

- In the Salesforce mobile app, you can edit one opportunity at a time. There’s no multiline editor.

## Multiple Currencies

- If your admin has enabled multiple currencies, your opportunity amounts are initially shown in your personal currency. To track the sales revenue in another currency, change the Opportunity Currency picklist.

## Opportunity Splits

- When team selling and splits that total 100% are enabled, as the opportunity owner, you’re automatically added to the opportunity team and assigned 100% of the split.