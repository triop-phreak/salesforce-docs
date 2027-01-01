---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 572d5c8815a9e9c2616d75ab6d3f79c6264c0f509ce5909a54d91d0aeb6bcdae
title: Consume Decision Table Asynchronous Events with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_consume_decision_table_asynchronous_events_using_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_consume_decision_table_asynchronous_events_using_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a38b984f2bfbd444079ff839e33d7da02b359d0afe250a03bbc23690bd6af9
description: Trigger actions by using flows when decision table operations complete asynchronously.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Consume Decision Table Asynchronous Events with Flows

Trigger actions by using flows when decision table operations complete asynchronously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11623e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11623e71 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11623e71 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11623e71 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11623e71 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Triggered Automations**, then select **Platform Event-Triggered Flow**.
4. In the Flow Builder, in the Platform Event-Triggered Flow element, click **Choose Platform Event**.
5. In Platform Event, find and select **DecisionTableActionEvent**.
    
    ![Select the DecisionTableActionEvent to trigger a Platform-Event Triggered Flow when decision table operations complete asynchronously.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_dt_event_with_flow.png)
6. Configure the flow.
    
    For example, you can update the Decision Table description with the event details.
7. **Save** and **Activate** your flow.

When a DecisionTableActionEvent is completed asynchronously, it triggers your flow.