---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f6499a12a3e2f5aabd5b55c276d586212f8780249c4b437c106df32abd6ded6
title: Automate Flows in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_orchestrate_a_workflow_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_orchestrate_a_workflow_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e048b89eac66693d018606b6fb804699af54440ef86e1d6d73d97482067e34d
description: Define automations and chain together Data 360 processes that include ingestion (Salesforce CRM and Amazon S3 data streams), segmentation and activation, identity resolution, and calculated insights. You can run processes in a sequence as needed instead of waiting to run them at a scheduled time. For example, you can chain the processes to refresh calculated insights or run segmentation when data ingestion is completed. You can define automations to monitor flow runs or check their progress. Use Flow Builder to create Data 360 flows. With Flow Builder, you can build complex enterprise-scale automation with automated triggers, reusable building blocks, and prebuilt solutions.
products:
  - Data 360
release: "264"
---
# Automate Flows in Data 360

Define automations and chain together Data 360 processes that include ingestion (Salesforce CRM and Amazon S3 data streams), segmentation and activation, identity resolution, and calculated insights. You can run processes in a sequence as needed instead of waiting to run them at a scheduled time. For example, you can chain the processes to refresh calculated insights or run segmentation when data ingestion is completed. You can define automations to monitor flow runs or check their progress. Use Flow Builder to create Data 360 flows. With Flow Builder, you can build complex enterprise-scale automation with automated triggers, reusable building blocks, and prebuilt solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d206434e71">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206434e71 ">To create autolaunched flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206434e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Create an autolaunched flow that defines the complete workflow of the Data 360 processes.

1. In Data 360, select **Setup**.
2. In the Quick Find box, enter Flows, and select **Flows**.
3. Click **New Flow**.
4. Select **Start From Scratch**, then click **Autolaunched Flow (No Trigger)**, and then click **Create**.
    
    The autolaunched flow runs when a button is clicked. It doesn’t require user interaction.
5. On the canvas, click **Add Element**, and then click **Action**.
6. In the left pane, click Data 360, and select a Data 360 action.
7. Enter the label, input values, and then click **Done**.
8. On the canvas, click **Add Element**, and then click **Wait for Conditions**.
    
    When a flow pauses, it waits for one or more resume events. Resume the flow when a specified platform event is published.
9. Enter the label and wait configuration label.
10. Go to the Resume Event tab and select **A Platform Event Message is Received**.
11. From the Platform Event dropdown, select an event, and then click **Done**.

Create a record-triggered flow to publish a platform event in Data 360.

- **[Create a Record-Triggered Flow in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_custom_platform_event.htm&release=264.0.0&type=5)**  
    Create a record-triggered flow to publish platform events of Data 360 actions. You can use the published platform event to resume your paused auto-launched flow. With a record-triggered flow, you can update another record, send a notification, initiate a process, or maintain data consistency. A record-triggered flow runs only when a record is created or updated. It can update a record 10 times faster than a record-change process.
- **[Guidelines and Limits for Automations](https://help.salesforce.com/s/articleView?id=data.c360_a_guidelines_and_limits_for_workflows.htm&release=264.0.0&type=5)**  
    You can configure automations based on your requirements using the Data 360 actions. When planning an automation, make sure to review the guidelines and limits. Throttling limits the maximum number of API requests triggered within a specified time period.

#### See Also

- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5&language=en_US)