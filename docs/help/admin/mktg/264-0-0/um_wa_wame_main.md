---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c45032edafc1c7390f0bf59db57254f6b66cee73f4472e7786e83b77205b705e
title: How WhatsApp Account Model Evolution (WAME) Affects Marketing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_wa_wame_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_wa_wame_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10ead3168cacd73824a5714aea58b713c2463e9fadb28e339ed05729a95a476b
description: Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# How WhatsApp Account Model Evolution (WAME) Affects Marketing Cloud

Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing Cloud Engagement</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement</td></tr></tbody></table>

Meta migrates your existing accounts automatically. If Salesforce is the only provider on your phone number, you don't have to act. Your WhatsApp messaging in Marketing Cloud Engagement (MCE) and Unified WhatsApp keep working with no reconfiguration, and WAME adds no new SKU or add-on license.

Some setups require action. To find out whether WAME affects you, check your setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14589e103">SETUP</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14589e106">WHAT TO DO</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e103 ">Salesforce is the only provider on your phone number</td>

          <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e106 "> Nothing. Meta migrates your account automatically.</td>

        </tr>
        <tr class="">
          <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e103 ">You're moving a phone number from MCE to Unified WhatsApp</td>

          <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e106 ">This migration requires a manual workaround. See <a href="https://help.salesforce.com/s/articleView?id=mktg.um_wame_mcetomcn_migration.htm&amp;release=264.0.0&amp;type=5" title="Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.">Migrate a WhatsApp Number from MCE to Unified WhatsApp</a>.</td>

        </tr>
        <tr class="">
          <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e103 ">You share a phone number with another provider</td>

          <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d14589e106 ">
            <p>Conversation routing: Set up conversation routing in Meta. Salesforce supports
              only the primary provider role in all Marketing Cloud editions. To migrate a WhatsApp
              number from another business solution provider, see <a href="https://help.salesforce.com/s/articleView?id=mktg.um_wame_bsptomcn_migration.htm&amp;release=264.0.0&amp;type=5" title="Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.">Migrate a WhatsApp Number from Another BSP</a>.</p>
            <p style="margin-bottom:0;">Consent: Providers sharing
              a number can't align consent. Recipients can receive messages after opting out
              through another provider. Use one provider or manually align consent across
              providers, including Salesforce.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Conversation Routing Works

When you share a phone number with another provider, Meta's conversation routing decides which provider owns each conversation. If you're the only provider on your number, skip these steps.

- **Primary provider**: Receives inbound messages and owns the conversation.
- **Standby provider**: Can view the conversation but doesn't own it. You can share the full conversation history or an AI summary with a standby provider.
- **Escalation provider**: Takes ownership of a conversation when it's escalated, for example from a bot to a human agent. You define what counts as an escalation.

What Salesforce supports

Salesforce supports only the primary provider role. Salesforce doesn't:

- Act as a standby provider
- Act as an escalation provider
- Pass a conversation to another provider or accept one passed to it
- Show or store AI conversation summaries

Set up Salesforce in Meta

- Add Salesforce as a partner on the phone number through Embedded Signup, Meta's sign-up flow that connects your WhatsApp account to Salesforce.
- Set Salesforce as the primary provider for each message category that Salesforce handles.
- Leave Salesforce out of the partners with conversation access (standby).
- Don't set Salesforce as the escalation partner.

- **[Migrate a WhatsApp Number from MCE to Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.um_wame_mcetomcn_migration.htm&release=264.0.0&type=5)**  
    Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.
- **[Migrate a WhatsApp Number from Another BSP](https://help.salesforce.com/s/articleView?id=mktg.um_wame_bsptomcn_migration.htm&release=264.0.0&type=5)**  
    Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.