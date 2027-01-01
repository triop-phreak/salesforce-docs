---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54274ac9ab409c820ff3cfc32f18eac210267f360e853c72ccffb1aecfb12298
title: Attendance Management Agent Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_agent_attendance_management_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_agent_attendance_management_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d9295c63e8c49323b26558754826a764de0062d8e7aa43f6de697851de20cc3
description: To use Attendance Management Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Education
release: "264"
---
# Attendance Management Agent Considerations

To use Attendance Management Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Education Cloud, Einstein for Education Cloud add-on, Data 360, Marketing Cloud
              Next with the Salesforce Message Credits - SMS add-on and at least one Salesforce SMS
              Code Lease add-on, an applicable Salesforce Voice add-on, applicable Agentforce add-on
              licenses, and Slack. </p>
            <p style="margin-bottom:0;">For more support on Marketing Cloud Next, Salesforce Voice,
              and Agentforce add-on licenses, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Language and Locale Support

Attendance Management Agent supports the languages and locales supported by Agentforce Voice, as described in [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

Attendance Management Agent is a voice agent, and voice agents are monolingual. A voice agent listens and responds only in its configured default language.

## Large Language Model Support

Attendance Management Agent supports the models supported by the Agentforce Service Agent type, as described in [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US).

## Einstein Trust Layer Service Support

Attendance Management Agent supports the Einstein Trust Layer services supported by the Agentforce Service Agent type, as described in [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US).

## Usage Types Consumed by Attendance Management Agent

Attendance Management Agent uses Agentforce Service Agent template and consumes the same usage types as Agentforce Service Agent. For the full list, see the usage types billed in [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US).

Because Attendance Management Agent is a voice agent, it also consumes Agentforce Voice usage types, such as Agentforce Voice Minutes. See the billable usage types in [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).