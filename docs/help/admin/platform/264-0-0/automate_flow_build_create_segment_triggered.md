---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e365b51e6f220a0b988a4d34b4c51679dd5f2890f0d16582606576fbf9e557
title: Create a Segment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_create_segment_triggered.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_segment_triggered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38bb99eab6e14fecf21ada694d5ba77776df6b71240463d2bed0f43b25465b78
description: Create a segment-triggered flow that runs on a schedule and sends messages to a segment of people. You can set a segment-triggered flow to run once, either immediately or at a specific time and date, or you can set the flow to run on a recurring schedule.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Segment Flow

Create a segment-triggered flow that runs on a schedule and sends messages to a segment of people. You can set a segment-triggered flow to run once, either immediately or at a specific time and date, or you can set the flow to run on a recurring schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d331784e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d331784e83 ">To view, save, and activate a segment-triggered flow :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d331784e83 ">
              <p>Legacy Data Cloud Marketing Admin</p>
              <p>OR</p>
              <p>All of these permissions:</p>
              <ul>
                <li>Manage Flow</li>

                <li>View Setup</li>

                <li>View All Data</li>

                <li>Data 360 User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a segment flow.
    
    1. From the Automation app or Flows tab, click **New**. Search for and select **Audience Flow**.
    2. From Setup, click **New Flow**. Search for and select **Audience Flow**.
    
    The flow canvas opens with the start node added and the Select Source panel open on the right.
3. In the Select Source panel, select **Segment**.
    
    The segment configuration options appear in the panel.
4. For Data Space, select **default** or another data space you've set up.
    
    To learn about data spaces, see [About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US).
5. Optionally, for Data Graph, select the data graph you want to use.
    
    To learn about data graphs, see [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&type=5&language=en_US).
    
    The flow opens in Flow Builder.
6. Schedule when you want the flow to run.
    1. Click **+Set Schedule**.
    2. Specify whether to run the flow once or on a recurring basis.
    3. Specify whether to start the flow at a specific date and time, or to run immediately.
    4. If sending the flow once immediately, close the Set a Schedule panel. Otherwise, set the date, time, and time zone.
    5. If sending the flow once at a specific date and time, close the Set a Schedule panel. Otherwise, set how often to run the flow and whether you want it to run on weekends.
    6. Set the re-entry conditions for the recipients.
    7. Close the Set a Schedule panel.
7. Specify the recipients that receive the messages.
    
    1. Click the Start element.
    2. Click **+Select Segment**.
    3. Select the segment of recipients that you want to use.
        
        To learn about segments, see [Create Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US). For Data 360 API activation, pick a segment that's built on the data model object you selected for activation membership during API activation creation.
    4. Specify when to update the segment information. Segment data updates whenever it's republished. To keep the segment’s normal publishing schedule, select **On the segment’s publish schedule**. To override the segment’s publishing schedule and republish the segment before the flow runs, select **Immediately before running this flow**.
    5. Select an activation template. If the segment type is Unified Individual, then selecting an activation template is optional but recommended. Without an activation template, the flow uses more expensive Data 360 queries to derive contact points, which increases credit consumption. To learn more about activation templates, see [Activation Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_template.htm&language=en_US). To optimize queries, when you configure the activation template, follow these recommendations:
    
    - For the activation template's **Source Priority Order**, select the source that matches the Data Source of the data stream that the data comes from. For example, if the Data Source of your Lead data stream is Salesforce\_Home, select Salesforce\_Home.
    - For the email address path, use `Contact Point Email.Party > Individual.Individual Id, Individual.Individual Id > Unified Link Individual.Individual Id, Unified Link Individual.Unified Individual Id > Unified Individual.Unified Individual Id`.
    - For the phone path, use `Contact Point Phone.Party > Individual.Individual Id, Individual.Individual Id > Unified Link Individual.Individual Id, Unified Link Individual.Unified Individual Id > Unified Individual.Unified Individual Id`.
    
    1. Optionally, set the contact point priority order for the flow to use with each individual that's referenced in the flow. To learn about contact points and priority order, see [Contact Points and Source Priority Order](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&language=en_US).
8. Optionally, set exit rules for when a segment member should leave the flow and stop getting messages.
    1. Next to Exit Rules, click **Edit**.
    2. Click **+Add Exit Rule**.
    3. Add conditions for when a segment member should stop receiving messages from the flow.
9. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_plus.png) and select Action. In the action panel, add elements to your flow to perform the actions you want. For example, to send an email, add a Send Email Message element. To use an API activation, add a Send to Data 360 Activation element. You can add multiple Send to Data 360 Activation elements to a flow. For more information about elements available only for marketing flows, like segment-triggered flows, see [Flow Builder Elements for Marketing Flows](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg.htm&release=264.0.0&type=5 "A Flow Builder element represents an action that a flow can run. Examples include decisions based on criteria and creating and deleting Salesforce data. Some Flow Builder elements are available only in Marketing or Data 360, such as Send Email Message and Send SMS Message.").
10. Save the flow.
11. Test the flow with debug and then activate it.