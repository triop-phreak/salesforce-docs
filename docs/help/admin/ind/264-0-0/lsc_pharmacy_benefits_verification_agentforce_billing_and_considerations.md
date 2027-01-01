---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd4e8c40a9fd13417109bfcc0cf4d1bb0886eb814ad357aaa37cd19e261aec12
title: Considerations and Limitations for Agentforce for Pharmacy Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_agentforce_billing_and_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_agentforce_billing_and_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd39098db4ed2af714a30b41b3d7e856c5bc14e37d8426cc2190e8a96600b4e8
description: To use Agentforce for Pharmacy Benefits Reverification, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Life Sciences
release: "264"
---
# Considerations and Limitations for Agentforce for Pharmacy Benefits Reverification

To use Agentforce for Pharmacy Benefits Reverification, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Genie Data platform, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

## Feature Language and Locale Support

Agentforce for Life Sciences supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Feature Large Language Model Support

Agentforce for Pharmacy Benefits Reverification supports the models supported on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_large_language_model_support.htm&type=5).

## Einstein Trust Layer Service Support

Agentforce for Pharmacy Benefits Reverification supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US). Ask your system administrator about which Einstein Trust Layer services are enabled in your org and available for Agentforce for Pharmacy Benefits Reverification.

For Life Sciences features that use AI agents, see [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&type=5&language=en_US).

## Billing Considerations for Agentforce for Pharmacy Benefits Reverification

Use of the Draft or Revise Email and Summarize Patient Response for Benefits Reverification actions impacts credit consumption. These actions rely on Einstein Requests, and invoke generative AI through Agentforce to draft emails and to summarize patient responses.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210519e150">DIGITAL WALLET CARD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210519e153">USAGE TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210519e156">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210519e159">NOTES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e150 ">Einstein Requests</td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e153 ">Standard Einstein Request</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e156 ">Usage is calculated based on the number of calls to the LLM gateway if the gateway uses a Salesforce LLM.</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e159 ">This usage type isn’t billed when it's associated with a generative AI action that
              qualifies as unmetered human context usage. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;language=en_US" target="_blank">Generative AI Usage and Billing</a>. </td>

          </tr>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e150 ">Flex Credits</td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e153 ">Standard Action</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e156 ">
              <p>Usage is determined by the number of standard agent actions. Each standard agent action
                includes the processing of up to 10,000 tokens. Tokens are units of data processed by AI
                models. Actions exceeding this limit are counted as a separate standard action each time
                the 10,000 token limit is exceeded. For example, processing 20,001 tokens is 3 standard
                actions. Actions involving lengthy prompts sent to the LLM can be counted as multiple
                actions where the 10,000 tokens per action limit is exceeded. </p>
              <p>Standard agent actions
                are actions that are available out-of-the-box. To check the list of Standard actions, see
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>.
              </p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="lsc_pharmacy_benefits_verification_agentforce_billing_and_considerations__note_gb1_wyz_fgc"><a name="lsc_pharmacy_benefits_verification_agentforce_billing_and_considerations__note_gb1_wyz_fgc"><!-- --></a><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription
                      has been purchased for each user that accesses these actions, such as a subscription to
                      Einstein for Sales Add-on or Einstein for Service Add-on. To determine which subscription
                      is required for such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                      requirement is not technically enforced yet, users who don’t have the required add-on
                      license will lose access to such actions for which they don’t have a license when the
                      requirement is enforced.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d210519e159 ">NA</td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.

#### See Also

- [_Salesforce Help_: Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)
- [_Salesforce Help_: Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)