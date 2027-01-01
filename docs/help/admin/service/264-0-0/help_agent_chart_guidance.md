---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33ec79dc215bb78ceb16a3d9a3c61498d6dd1e004d0c12ffab422025fdc0c4d5
title: Resolution Analytics Charts and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_chart_guidance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_chart_guidance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0c61261281d764c62df78fa11070251c8b86f9fabf3a4fe753325a1db3f77a7
description: Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Resolution Analytics Charts and Actions

Use the billing resolution analytics charts to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Use this guidance to spot channel-specific escalation spikes, resolution trends, and knowledge gaps. Then take the recommended actions, such as reviewing escalation flows, updating the grounded knowledge, or refining the welcome greeting.

## Billing Outcomes and Reasons by Channel

This chart breaks down billing outcomes and reasons by channel to compare agent performance across them. Use it to spot channel-specific escalation spikes or low adoption.

![This chart breaks down billing outcomes and reasons by channel to compare agent performance across them.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_biling_outcome_reasons_by_channel.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>What to Look For</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Performance and resolution rate differences across channels, including Web
              Chat, Help Portal, and Voice.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Actions to Take</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Channel-Specific Escalation Spikes:</strong> Inspect channel escalation flows and
                greeting messages for that specific channel. See <a href="https://help.salesforce.com/s/articleView?id=service.help_agent_default_settings.htm&amp;release=264.0.0&amp;type=5">Customize How to Transfer Escalated Conversations</a>.</p>
              <p style="margin-bottom:0;"><strong>Low Channel Adoption:</strong> Re-evaluate widget placement or ensure phone numbers
                and portal links are accessible.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Billing Outcomes Over Time

This chart tracks resolved versus unresolved outcomes and volume day by day to reveal trends rather than one-off snapshots. Rising unresolved rates or sudden volume drops signal issues worth investigating.

![This chart tracks resolved versus unresolved outcomes and volume day by day.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_billing_outcomes_over_time.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>What to Look For</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trends in Resolved versus Not Resolved conversations Volume spikes over
              time</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Actions to Take</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>High Unresolved Rate:</strong> Review failed conversation transcripts and update
                grounded knowledge, including as knowledge articles or uploaded files.</p>
              <p><strong>High Insufficient Turns (less than 2 turns):</strong> Clarify the Agent Welcome
                Greeting to better direct customer requests.</p>
              <p style="margin-bottom:0;"><strong>Volume Drops:</strong> Verify channel deployment, embedded scripts, and guest user
                permissions.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Billing Outcome Details

This chart shows the specific reasons behind each billing outcome with percentages, plus drill-down into individual conversations and turn counts. Filter by "Not Resolved" to uncover knowledge gaps or spot user drop-off points.

![This chart shows the reasons behind each billing outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_billing_outcome_details.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>What to Look For</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Individual conversation metrics Turn counts Specific resolution or
              non-resolution reasons</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Actions to Take</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Identify Knowledge Gaps:</strong> Filter by "Not Resolved" to find common unhandled
                topics and build new Knowledge content or agent topics.</p>
              <p style="margin-bottom:0;"><strong>Optimize Flow:</strong> Analyze short conversations to identify user drop-offs or
                prompt confusion.</p>
            </td>

          </tr>
        </tbody>
      </table>