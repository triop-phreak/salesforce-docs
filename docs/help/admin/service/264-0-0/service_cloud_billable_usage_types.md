---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c31f33b4307600fdcb586fa2ddf26585060d9fbec3333f0617d486580bc6bbfb
title: Service Cloud Billable Usage Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_cloud_billable_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_cloud_billable_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c662cea850f150568108665de261bdcb3340cfe5decb29b22c6163a1e2da81
description: Usage of certain features of Service Cloud in a production environment impacts credit consumption.
products:
  - Service Cloud
release: "264"
---
# Service Cloud Billable Usage Types

Usage of certain features of Service Cloud in a production environment impacts credit consumption.

For more information on how usage is billed, refer to your contract or contact your account executive.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US).

The number of credits consumed is based on the number of units of each usage type used multiplied by the multiplier listed on the rate card for the usage type. In Digital Wallet, Service consumption is tracked on the following consumption cards.

## Agentforce Service Agent Usage Types

Agentforce Service Agent (ASA) only supports inbound conversations, which are conversations that a user initiates.

 
| TYPE | DESCRIPTION |
| --- | --- |
| Agentforce: ASA Messaging | To learn about this usage type and how conversation windows are defined, see [Generative AI Billable Usage Types](http://sfdc.co/agentforce-usage-types). |

## Customer Signals Intelligence Usage Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e104">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e107">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e104 ">Customer Signals Intelligence</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e107 ">
              <p>Usage is calculated based on Customer Signals Intelligence.</p>
              <p style="margin-bottom:0;">The Customer Signals Intelligence type standardizes how customer interactions are
                measured and analyzed across different channels.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Agentforce Voice Minutes Usage Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e151">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e154">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e151 ">Agentforce Voice Minutes</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e154 ">
              <p>Usage is determined by the duration of the
                voice call between an end user and Agentforce Voice. Usage is rounded up to the next full
                minute, meaning any fraction of a minute is treated as a full minute. </p>
              <p>For example, </p>
              <ul>
                <li>A call of 60 seconds is billed as 1 minute. </li>

                <li>A call of 61 seconds is billed as 2 minutes.</li>

              </ul>
              <p style="margin-bottom:0;">If your org has both Agentforce Voice Actions and Agentforce Voice Minutes enabled,
                Voice Minutes take precedence for billing. When Agentforce Voice Minutes are available in
                your org, only Agentforce Voice Minutes are metered, and Voice Actions usage types are not
                applied to the same activity. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Help Agent Resolutions Usage Type

The pricing model for the Agentforce Help Agent is strictly outcome-based, meaning we only charge when the agent successfully resolves an inquiry or request.

A billing duration is considered to be resolved if these conditions are met.

- The session isn't abandoned (the user sends at least two messages, and the agent provides at least two responses).
- The user provides explicit positive final feedback or a thumbs up.
- If no feedback is provided, the user doesn't request an escalation (for example, a transfer to a support rep or a support case creation).

Billing consumption is calculated based on the total number of these successful outcomes across channels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e227">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e230">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e233">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e227 ">Help Agent Resolutions</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e230 ">
              <p>A successful, billable outcome from a self-service session.</p>
              <p style="margin-bottom:0;">Each Resolution consumes exactly <strong>400 Flex Credits</strong>.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e233 ">
              <p><strong>Does Not Qualify:</strong></p>
              <ul>
                <li>Abandoned sessions.</li>

                <li>Sessions where the final explicit feedback is negative.</li>

                <li>Sessions that escalate to a support rep or support case before any feedback is
                  provided.</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Exceptions:</strong> This doesn't apply to Agentic Logins or Agentic Members.</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are the Help Agent Resolutions subusage types.

 
| SUBUSAGE TYPE | DESCRIPTION |
| --- | --- |
| Enhanced Chat & Portal | Usage is calculated based on the number of interactions resolved by Help Agent through Enhanced Chat. A resolution is defined as up to 2 hours of interaction. If the user interacts with the agent for more than 2 hours, it's counted as a second resolution. |
| Third-Party Messaging Channels | Usage is calculated based on the number of interactions resolved by Help Agent through third-party messaging channels such as WhatsApp, Facebook Messenger, or SMS. A resolution is defined as up to 2 hours of interaction. If the interaction exceeds 2 hours, it's counted as a second resolution. |
| Voice | Usage is calculated based on the number of interactions resolved by Help Agent through a voice call. The duration limit for a single resolution is 10 minutes. Calls extending beyond 10 minutes are counted as multiple resolutions (for example, a 12-minute call is counted as 2 resolutions when resolved). |
| Bring Your Own Channel | Usage is calculated based on the number of interactions resolved by Help Agent through your own channel. A resolution is defined as up to 2 hours of interaction. |
| Email | Usage is calculated based on the number of interactions resolved by Help Agent through conversational email. A single resolution is defined as up to 3 days of interaction. Interactions exceeding this duration are counted as an additional resolution. |

## Telephony Usage Types

Tracks Contact Center Voice Credits consumption by Agentforce Contact Center in the US and Canada. To monitor real-time consumption of Inbound Telephony Minutes and Outbound Telephony Minutes, go to your Salesforce Digital Wallet and view the Contact Center Voice Credits consumption card.

The supported code types for usage tracking are 10DLC and Toll-Free. The parenthetical qualifiers, (48 States) and (Hawaii+Alaska), are exclusively for the United States because calls are charged differently in Hawaii and Alaska.

Use these telephony usage and sub-usage types to monitor Contact Center Voice Credits consumption.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e387">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e390">SUB-USAGE TYPES</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e393">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e387 ">Inbound Telephony Minutes</td>

            <td data-label="SUB-USAGE TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e390 ">
              <p><strong>For Canada:</strong> 10DLC, Toll-Free. </p>
              <p style="margin-bottom:0;"><strong>For US:</strong> 10DLC (48 States), 10DLC
                (Hawaii+Alaska), Toll-Free.</p>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e393 ">Tracks inbound Contact Center Voice Credits for Agentforce Contact
              Center.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e387 ">Outbound Telephony Minutes</td>

            <td data-label="SUB-USAGE TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e390 ">
              <p><strong>For Canada:</strong> Domestic_10DLC, Domestic_Toll-Free. </p>
              <p style="margin-bottom:0;"><strong>For US:</strong>
                Domestic_10DLC (48 States), Domestic_10DLC (Hawaii+Alaska),
                Domestic_Toll-Free.</p>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e393 ">Tracks outbound Contact Center Voice Credits for Agentforce Contact
              Center.</td>

          </tr>
        </tbody>
      </table>

## Salesforce Message Credits - SMS

SMS message credit requirements for the Agentforce Contact Center Digital add-on apply starting March 27, 2026, with additional updates on May 1, 2026.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e462">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e465">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e468">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e462 ">SMS</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e465 ">
              <p style="margin-bottom:0;">Salesforce Message Credit usage is calculated based on the number of messages
                sent.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e468 ">
              <p>You’re charged for all mobile-originated (MO) and mobile-terminated (MT)
                messages.</p>
              <p style="margin-bottom:0;">Billing rates differ based on country destination and the originating phone
                number. To determine subtype rates, review the rate card at <a href="https://www.salesforce.com/products/salesforce-message-credits/" target="_blank">Multipliers for Salesforce Message
                  Credits</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Salesforce Message Credits - WhatsApp

WhatsApp message credit requirements for the Agentforce Contact Center Digital add-on apply starting March 27, 2026.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e526">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e529">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e532">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e526 ">WhatsApp</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e529 ">
              <p style="margin-bottom:0;">Salesforce Message Credit usage is calculated based on the number of messages
                sent.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e532 ">
              <p>Billing rates differ based on the subtype that each message falls into. To
                determine subtype rates, review the rate card at <a href="https://www.salesforce.com/products/salesforce-message-credits/" target="_blank">Multipliers for Salesforce Message
                  Credits</a>.</p>
              <p style="margin-bottom:0;">You’re charged for all messages sent from your account, whether they’re delivered
                or not.</p>
            </td>

          </tr>
        </tbody>
      </table>

## CMDB Enterprise

Describes how Configuration Management Database (CMDB) Enterprise meters active enterprise configuration items in Digital Wallet. Enterprise configuration items represent any configuration item that isn’t an end-user endpoint, such as servers, cloud resources, application services, and network devices.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e590">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e593">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139808e596">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e590 ">Active Enterprise Configuration Items</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e593 ">
              <p style="margin-bottom:0;">Configuration Item (CI)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d139808e596 ">
              <p style="margin-bottom:0;">CMDB Enterprise meters active enterprise configuration items. In Digital
                Wallet, you can view usage based on active configuration items and reflects the
                highest recorded count during the billing interval. The usage type includes
                enterprise configuration items such as servers, cloud resources, application
                services, and network devices. For more information on CMDB Enterprise, see <a href="https://help.salesforce.com/s/articleView?id=service.it_srvcs_usage_digital_wallet.htm&amp;type=5&amp;language=en_US" target="_blank">Monitor Usage for CMDB Enterprise in Digital
                  Wallet</a>.</p>
              <p style="margin-bottom:0;">The Service Cloud Billing and Metering service processes
                billing events from CMDB and sends them to Digital Wallet.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Rate Card for ASA](http://salesforce.com/service/rates/agentforce-service-agent/)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)
- [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&type=5&language=en_US)
- [Digital Wallet-Enabled Products and Rate Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&type=5&language=en_US)
- [Billing Considerations for Customer Experience Intelligence Signals](https://help.salesforce.com/s/articleView?id=service.concept_cxi_billing_usage_type.htm&language=en_US)