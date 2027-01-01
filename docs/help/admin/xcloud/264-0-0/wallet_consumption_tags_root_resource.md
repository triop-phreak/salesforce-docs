---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 481f9bd3aeaab998a2b3262c0da1f3ad198e1af7dd0b0b9628f5bfc0bead5e23
title: Understand Root Resource and Resource IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_tags_root_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tags_root_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91488567ab1a5961f7d3f8f76d454712edba90fadbf3b52590871e9fb719c3e1
description: The Digital Wallet data model includes two key identifiers, “Root Resource ID or API Name” and “Resource ID or API Name,” that capture what consumes credits in your consumption-based products. Knowing when each field populates or remains empty helps you accurately interpret usage reports and pinpoint what’s driving consumption.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Understand Root Resource and Resource IDs

The Digital Wallet data model includes two key identifiers, “Root Resource ID or API Name” and “Resource ID or API Name,” that capture what consumes credits in your consumption-based products. Knowing when each field populates or remains empty helps you accurately interpret usage reports and pinpoint what’s driving consumption.

See [Report Scenarios for Root Resource and Resource ID Fields](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tags_root_resource.htm&release=264.0.0&type=5 "Learn how “Root Resource ID or API Name” and “Resource ID or API Name” fields behave across common scenarios and find recommended configurations for tracking them in your reports.") for example use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e52">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e55">Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e58">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e52 ">Root Resource ID or API Name</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e55 ">Represents the top-level resource that initiates the credit consumption.
              Currently, this field is only populated when Agentforce agents initiate
              consumption.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e58 "><code>Agentforce_Employee_Agent_NG</code>, <code>Sales_Agent</code>,
              <code>Customer_Support_Agent</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e52 ">Root Resource Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e55 ">The object type of the root resource. It helps classify the initiating
              resource.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e58 "><code>BotDefinition</code></td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e52 ">Resource ID or API Name</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e55 ">Represents the specific resource or action that actually consumed the credits.
              This field represents the most granular level of usage (such as an agent action, a
              segment, or a data stream) and is populated for several billing events.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e58 ">
              <p><code>Answer_question_with_knowledge</code> (agent action)</p>
              <p><code>NYC_Customers_Summer_Campaign</code> (Data 360 segment)</p>
              <p style="margin-bottom:0;"><code>NTO_Event_Prospect</code> (Batch Data Stream)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e52 ">Resource Type</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e55 ">The object type of the specific resource, which provides additional context about
              what kind of feature consumed the credits and where its details are stored.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e58 ">
              <p><code>GenAiFunctionDefinition</code> (Agent action)</p>
              <p><code>MarketSegmentDefinition</code> (Data 360 segment)</p>
              <p style="margin-bottom:0;"><code>DataStreamDefinition</code> (data stream)</p>
            </td>

          </tr>
        </tbody>
      </table>

## Why is the “Root Resource ID or API Name” Field Sometimes Empty?

The Root Resource ID field is only populated when an Agentforce agent initiates the consumption. If your organization is consuming credits through non-agent features, such as Data 360 marketing segments, batch data pipelines, or data transforms, the Root Resource field remains empty. In these cases, the segment or pipeline is the primary resource.

## Why Is the “Resource ID or API Name” Field Sometimes Empty?

Resources and their associated usage types, such as Data 360 Storage or Real-Time Profile Caching, calculate consumption at the overall org level using peak/snapshot capacity (MAX aggregation). Therefore, they don’t have a Resource ID associated with them.

## When Are Both Root Resource ID and Resource ID Fields Populated?

You see both the `Root Resource ID or API Name` and `Resource ID or API Name` fields populated when consumption is triggered by an agent that is an action or a prompt.

## Report Scenarios for Root Resource and Resource ID Fields

Learn how “Root Resource ID or API Name” and “Resource ID or API Name” fields behave across common scenarios and find recommended configurations for tracking them in your reports.

### Agentforce Employee Agent

**The Scenario:** An employee interacts with an Agentforce Employee Agent to learn about company benefits. To answer the inquiry, the agent searches knowledge documents, triggering an "Answer question with knowledge" action.

- Root Resource ID: Agent API Name (`Agentforce_Employee_Agent_NG`)
- Root Resource Type: `BotDefinition`
- Resource ID: Action API Name (`AnswerQuestionWithKnowledge_<n>`)
- Resource Type: `GenAiFunctionDefinition`

**How to Build the Report**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Filters</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Dataspace</li>

                    <li>Resource ID or API Name not equal to <code>""</code></li>

                    <li>Entitlement Org ID equals <code>&lt;n&gt;</code></li>

                    <li>Root Resource Type equals <code>BotDefinition</code></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Group Rows</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Root Resource ID or API Name</li>

                    <li>Root Resource Type</li>

                    <li>Card Name</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Columns</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Resource Type</li>

                    <li>Resource ID or API Name</li>

                    <li>Usage Type Developer Name</li>

                    <li>Units Consumed</li>

                    <li>Event Time</li>

                    <li>Usage Business Env Type</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

In this report, you can see the breakdown (by Resource) of the consumption for the Agentforce Employee Agent (Root Resource).

![Shows the total units consumed by various agents. The X-axis represents the "Sum of Units Consumed," and the Y-axis lists the "Root Resource Id or Api Name," with a focus on the actions for the Employee Agent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-resource-root-by-agent.png)

### Data Cloud Segementation

**The Scenario:** A marketing team runs a July 4th Sales segment targeted at NYC customers to generate an email campaign list.

- Root Resource ID or API Name: Empty (not Agentforce Agent Flex Credit consumption)
- Resource ID or API Name: Segment name (July\_4th\_Segment)
- Resource Type: `MarketSegmentDefinition`

**How to Build the Report**

This report is filtered to show only the Segmentation usage type. Units Consumed indicates the total sum of credits consumed across all runs of that segment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Filters</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Dataspace</li>

                    <li>Resource ID or API Name not equal to <code>""</code></li>

                    <li>Entitlement Org ID equals <code>&lt;n&gt;</code></li>

                    <li>Usage Type Developer Name equals <code>DataCloud_Segments</code></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Group Rows</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Resource ID or API Name</li>

                    <li>Resource Type</li>

                    <li>Usage Type Developer Name</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Columns</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Event Time</li>

                    <li>Units Consumed</li>

                    <li>Usage Business Env Type</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Because the segment is not related to an agent, you don’t need to include Root Resource ID or API Name. If you do include it when building your report, it’s empty.

![Shows the "Sum of Units Consumed" on the X-axis across different market segments listed on the Y-axis. "July\_4th\_Segment" is the top consumer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-resource-by-segment.png)

### Batch Data Pipeline Ingestion

**The Scenario:** An account team ingests batches of invoice data into Data 360 to build unified customer profiles using a data stream called "NTO Event Prospect."

- Root Resource ID or API Name: Empty (not Agentforce Agent Flex Credit consumption)
- Resource ID or API Name: Data stream name (for example, NTO\_Event\_Prospect)
- Resource Type: `DataStreamDefinition`

**How to Build the Report**

The report is filtered to show you only the Batch Data Pipeline usage type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Filters</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Dataspace</li>

                    <li>Resource ID or API Name not equal to <code>""</code></li>

                    <li>Entitlement Org ID equals <code>&lt;n&gt;</code></li>

                    <li>Usage Type Developer Name equals
                      <code>DataCloud_BatchDataPipeline</code>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Group Rows</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Usage Type Developer Name</li>

                    <li>Resource ID or API Name</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Columns</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>Card Name</li>

                    <li>Units Consumed</li>

                    <li>Event Time</li>

                    <li>Usage Business Env Type</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Because the segment is not related to an agent, you don’t need to include Root Resource ID or API Name. If you do include it when building your report, it’s empty.

![Shows "Sum of Units Consumed" on the X-axis for various data streams. "Invoice\_Headers\_JM" shows the highest usage, followed by "InvoicesB\_BQ" and "InvoicesA\_BQ".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-resource-by-pipeline.png)