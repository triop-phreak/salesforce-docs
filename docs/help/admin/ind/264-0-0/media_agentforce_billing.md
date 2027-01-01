---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec8e33ac1466ab21166dde9926fc5cd4e758dc1fe726a8270ac6c95369f93e89
title: Billing Considerations for Agentforce for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_agentforce_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_agentforce_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655cf9ebab8470a295c203e620ae5ff9a51c6127bbd750a07d25ba75568b6f2d
description: Agentforce for Media actions uses Flex Credits to call generative AI. Use of Agentforce for Media impacts the consumption of credits used for billing in the Standard Action usage type.
products:
  - Media
release: "264"
---
# Billing Considerations for Agentforce for Media

Agentforce for Media actions uses Flex Credits to call generative AI. Use of Agentforce for Media impacts the consumption of credits used for billing in the Standard Action usage type.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54033e53">DIGITAL WALLET CARD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54033e56">USAGE TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54033e59">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54033e62">NOTES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d54033e53 "><span>Flex Credits</span></td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d54033e56 ">Standard Action</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d54033e59 ">
              <p>Usage is determined by the number of standard actions called by the agent in a text
                conversation. Currently, every standard action called by the agent is metered as one
                standard action, irrespective of the number of tokens processed. </p>
              <p>Standard agent actions are actions that are available out-of-the-box. To check the list
                of Standard actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                      each user that accesses these actions, such as a subscription to Agentforce for Sales
                      Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                      such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                      requirement is not technically enforced yet, users who don’t have the required add-on
                      license will lose access to such actions for which they don’t have a license when the
                      requirement is enforced.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d54033e62 ">This usage type applies only when Agentforce is configured. <span>This usage type isn’t billed when it's associated with a generative AI action that
                qualifies as unmetered human context usage. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;type=5&amp;language=en_US" target="_blank">Metering for Agentforce and Generative AI Usage</a>.</span></td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.

#### See Also

- [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)
- [Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)