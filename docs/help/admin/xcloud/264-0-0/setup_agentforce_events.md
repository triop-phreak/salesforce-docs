---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48aed3264c71e9479195508fffdceb27918ac05efdc0f71099c30935145e931e
title: Events in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc0db3a338c671f07250c208f8bcbee33565af1e9db9c619a15aab625d4e0ee7
description: Use Agentforce to get usage metrics for platform event usage in your org.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Events in Setup with Agentforce

Use Agentforce to get usage metrics for platform event usage in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63356e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to event usage. For more information about the usage data you can query, see [PlatformEventUsageMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_platformeventusagemetric.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63356e129">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63356e132">Example Utterances</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63356e135">Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e129 ">Get information on supported tasks for event usage</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e132 ">
              <ul>
                <li>“What can you do related to platform event usage?”</li>

                <li>“How can you help me with event usage?”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e135 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e129 ">Query event usage</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e132 ">
              <ul>
                <li>“What’s my event usage for the past 30 days?”</li>

                <li>“How many events were published in the last 24 hours?”</li>

                <li>“How many events have I subscribed to in the past 7 days?”</li>

                <li>“List all clients that received events in the last 24 hours.”</li>

                <li>“Show me publish and delivery activity for the YOUR_EVENT_NAME event.”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e135 ">View All Data</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e129 ">Query event usage trends</td>

            <td data-label="Example Utterances" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e132 ">
              <ul>
                <li>“How has my event usage changed compared to last week?”</li>

                <li>“What percentage of my deliveries were to CometD clients?”</li>

                <li>“Which events have seen the largest increase in usage?”</li>

              </ul>
            </td>

            <td data-label="Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d63356e135 ">View All Data</td>

          </tr>
        </tbody>
      </table>

**Event Considerations**

- To query event usage, you must have Enhanced Usage Metrics turned on in your org. You turn on Enhanced Usage Metrics via a metadata deployment. See [Enhanced Usage Metrics](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_monitor_enhanced_usage.htm).
- The maximum time frame for which you can query event usage is 30 days.
- If you query event usage without specifying a time frame, the agent will ask you for one.