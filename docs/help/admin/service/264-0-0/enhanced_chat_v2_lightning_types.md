---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a29e7804f9fcdd56e6a1d63c380c6a910bcf782be425fc7ae51ca5b80180ad1
title: Personalize the Enhanced Chat v2 UI with Custom Lightning Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enhanced_chat_v2_lightning_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_lightning_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5586162cc49884aeeb902e702547f200e5168bcf60e65ed722716aec4aef15a
description: Custom Lightning types enable you to customize the chat UI in Lightning Experience.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Personalize the Enhanced Chat v2 UI with Custom Lightning Types

Custom Lightning types enable you to customize the chat UI in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="enhanced_chat_v2_lightning_types__d907e991"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="enhanced_chat_v2_lightning_types__d907e991" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced
              SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own
              Channel</td>

          </tr>
        </tbody>
      </table>

Review the high-level process for creating a custom lightning type.

1. [Create a custom Lightning type bundle](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_clt_create.htm&language=en_US) in Setup.
2. Configure the Lightning type components:
    1. Customize how user input is collected by [defining the input component](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_change_comp_clt.htm&language=en_US).
    2. Customize how data is presented to the user by [defining the output component](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_change_outcomp_clt.htm&language=en_US).
3. Integrate the custom Lightning type into your agent action. See [Create a Custom Lightning Type for Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_clt_create.htm&language=en_US).
4. Deploy your custom Lightning type bundle to Lightning experience.