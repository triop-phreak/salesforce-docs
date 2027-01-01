---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4735f1a35949731ab8bef7576f932c2025772c3ddeb099623c71980e588454
title: Identify Bottlenecks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_example_identify_bottlenecks.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_identify_bottlenecks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 843a93d8841c42a87861f03ad279328101377f07f85fcde4eef184a65c57cb84
description: Use duration overlays and performance filters in Process discoverer to identify where cases are spending the most time in your process.
products:
  - Data 360
release: "264"
---
# Identify Bottlenecks

Use duration overlays and performance filters in Process discoverer to identify where cases are spending the most time in your process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29615e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29615e55 ">To identify bottlenecks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29615e55 ">Filter logs</td>

          </tr>
        </tbody>
      </table>

A bottleneck is a point in your process where cases slow down or queue up, increasing overall case duration. Apromore helps you identify bottlenecks by overlaying duration metrics on the process map and filtering cases by performance thresholds.

The duration overlay shows two types of time on the process map.

- **Processing time**—the average time to perform an activity. High processing time on a node shows where work takes longest.
- **Waiting time**—the average time between two consecutive activities. High waiting time on an arc shows where cases queue before the next step. An activity with multiple incoming arcs that all carry high waiting times is a strong bottleneck signal.

1. Open your event log in **Process discoverer**.
2. Switch the overlay metric to **Duration**.
    
    Each node and arc now shows the average duration. Activities and transitions with the highest durations are visually prominent, showing where the process loses the most time.
3. Change the aggregation to **Max** to show the worst-case durations at each step.
4. Apply a performance filter to isolate slow cases.
    1. Click the **Filter** icon in the toolbar.
    2. Select **Performance** and select **Case duration**.
    3. Set the threshold to retain only cases that exceed your expected duration—for example, cases that took more than 14 days.
    4. Click **OK**.
        
        The process map updates to show only the slow cases. Compare this filtered view to the full process map to see which activities and paths are responsible for the delays.
5. Use the arc duration filter to pinpoint long waiting times between specific activities.
    1. Click the **Filter** icon and select **Performance** > **Arc duration**.
    2. Select the arc between the two activities that you want to investigate and set a duration threshold.
    3. Click **OK**.
6. Optionally, switch to the Resource perspective to identify overloaded resources.
    1. In the **View** section, click the **Perspective** dropdown list and select **Resource**.
        
        Nodes represent individual workers and arcs represent handoffs. High waiting time on an arc between two resources indicates that the receiving resource is a bottleneck—the resource has too much work or runs on a different schedule.