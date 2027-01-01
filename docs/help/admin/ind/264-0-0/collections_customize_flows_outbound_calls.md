---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0832499c864a6ac55c117157d9c38312b8ea18e9e25b4446ebb53298bb589247
title: Customize Prebuilt Flows for Outbound Collections Dialer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_flows_outbound_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_flows_outbound_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7e0d5423b5afec1dc2387fbd269614f6da3d8ad7eb3e44ded5bd46ed1ece806
description: Clone and customize the prebuilt flows to determine how your collections campaign calculates representative availability, updates call details, and routes voice calls. These prebuilt flows manage the end-to-end outbound calling process, from initiating campaign calls to tracking rep status upon call completion.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Prebuilt Flows for Outbound Collections Dialer

Clone and customize the prebuilt flows to determine how your collections campaign calculates representative availability, updates call details, and routes voice calls. These prebuilt flows manage the end-to-end outbound calling process, from initiating campaign calls to tracking rep status upon call completion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10536e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e68 ">To customize the prebuilt flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Collections and Recovery includes seven prebuilt flows that helps you to automate outbound calling to delinquent borrowers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.55481727574751%">
          <col style="width:33.222591362126245%">
          <col style="width:33.222591362126245%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10536e112">Flow Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10536e115">Flow Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10536e118">Trigger</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 ">
              <a href="#determine_rep_availability" title="The flow calculates the number of Collections representatives available to handle outbound calls by retrieving real-time metrics for all online reps, currently occupied reps, and queued or dialed call volume. Clone, customize, and activate this flow.">Determine Collections Rep
                Availability</a>
            </td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Auto-Launched flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">Triggered by the flow, Create Collections Rep Availability Event</td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 ">
              <a href="#create_rep_availability_event" title="The flow creates an event to notify Collections rep availability by checking if at least one Collections rep is online and available. Sets the event’s CampaignIdentifier to the actionableListId passed into the flow if a voice call queue exists. Otherwise, it sets the identifier to Null. Clone, customize, and activate this flow.">Create Collections Rep
                Availability Event</a>
            </td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Auto-Launched flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">
              <p>Triggered by these flows:</p>
              <ul>
                <li>Update Collections Campaign Voice Call Details</li>

                <li>Check Collections Rep Availability on Call Completion</li>

                <li>Check Collections Rep Availability On Voice Call Readiness</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 ">
              <a href="#update_campaign_call_details" title="The flow updates the Collections Campaign Call details, such as call connection status and voice call ID. The flow then calls the Create Collections Reps Availability Event subflow, which creates a Collections Reps Availability Event by checking if at least one Collections Rep is online and available. Clone, customize, and activate the flow.">Update Collections Campaign Voice
                Call Details</a>
            </td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Record-Triggered flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">The flow is triggered when a voice call record is created or updated.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 ">
              <a href="#check_rep_availability_call_completion" title="When a Collections rep closes an assigned call, the flow runs a subflow that checks if at least one rep is online and available to create a Collections Rep Availability Event. Clone, customize, and activate the flow.">Check Collections Rep
                Availability on Call Completion</a>
            </td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Record-Triggered flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">The flow is triggered when an agent work record created or updated.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 ">
              <a href="#check_rep_availability_call_readiness" title="When a Collections rep is eligible to take a voice call, and creates a Collections Reps Availability Event by checking if at least one Collections Rep is online and available. Clone, customize, and activate the flow.">Check Collections Rep
                Availability On Voice Call Readiness</a>
            </td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Record-Triggered flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">The flow is triggered when a user presence record is created or updated.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 "><a href="#route_campaign_call" title="The flow updates the voice call record with the collection plan details, and directs a voice call to a routing queue. Clone, customize, and activate the flow.">Update and Route Collection Campaign
                Call</a></td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Omni-Channel flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">Reference this flow when <a href="https://help.salesforce.com/s/articleView?id=ind.collections_setup_service_cloud_voice_amazon_connect.htm&amp;release=264.0.0&amp;type=5" title="Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect) integrates Amazon's cloud contact center directly into the Service Cloud Console. This creates a unified rep workspace that combines phone, digital channels, and customer data, and prevents Collections reps from switching between separate phone systems and the Salesforce app. Turn On Salesforce Voice with Amazon Connect, set up contact center, update root-email address, turn on Service Setup Assistant, configure Omni-Channel unified routing and after conversation work time.">configuring
                Omni-Channel Unified Routing for the Amazon contact center</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e112 "><a href="#initiate_campaign_calls" title="The flow iterates over all collection plans linked to the actionable list, confirms Collections Rep availability, and initiates a Collections call. Clone, customize, and activate the flow.">Initiate Collections Campaign
                Calls</a></td>

            <td data-label="Flow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e115 ">Schedule-Triggered flow</td>

            <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d10536e118 ">NA</td>

          </tr>
        </tbody>
      </table>

## Determine Collections Rep Availability

The flow calculates the number of Collections representatives available to handle outbound calls by retrieving real-time metrics for all online reps, currently occupied reps, and queued or dialed call volume. Clone, customize, and activate this flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Determine Collections Rep Availability**.
3. From the action menu, click **Save As New Flow**.
4. Enter flow label and API name, and save the changes. Note the cloned label and API name for future reference.
5. Activate the flow.

## Create Collections Rep Availability Event

The flow creates an event to notify Collections rep availability by checking if at least one Collections rep is online and available. Sets the event’s CampaignIdentifier to the actionableListId passed into the flow if a voice call queue exists. Otherwise, it sets the identifier to Null. Clone, customize, and activate this flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Create Collections Rep Availability Event**.
3. From the action menu, click **Save As New Flow**.
4. Enter flow label and API name and save the changes. Note the cloned label and API name for future reference.
5. Edit the flow to update the subflow element that calls the Determine Collections Rep Availability flow. Update this reference to use the label of the cloned Determine Collections Rep Availability flow.
    1. Find the subflow element that is calling the flow, Determine Collections Rep Availability. Make sure that you note the label and API name of this subflow element.
    2. Delete this element and re-insert the subflow element in the same position.
    3. Click the newly added subflow element.
    4. Search for the label of the cloned Determine Collections Rep Availability flow, and select it.
    5. Enter the exact label and API name that you copied earlier in step a for the new subflow element, and then save the changes.
        
        If you modify this label and API name, make sure that you update all references to it within the flow.
    6. Save the changes.
6. Activate the flow.

## Update Collections Campaign Voice Call Details

The flow updates the Collections Campaign Call details, such as call connection status and voice call ID. The flow then calls the Create Collections Reps Availability Event subflow, which creates a Collections Reps Availability Event by checking if at least one Collections Rep is online and available. Clone, customize, and activate the flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Update Collections Campaign Voice Call Details**.
3. From the action menu, click **Save As New Flow**.
4. Edit the flow to update the subflow element that calls the Create Collections Rep Availability Event flow. Update this reference to use the label of the cloned Create Collections Rep Availability Event flow.
    1. Find the subflow element that calls the flow, Create Collections Rep Availability Event. Make sure you note the label and API name of this Subflow element.
    2. Delete this element and re-insert the Subflow element in the same position.
    3. Click the newly added Subflow element.
    4. Search for the label of the cloned Create Collections Rep Availability Event flow, and select it.
    5. Enter the exact label and API name that you copied earlier in step a for the new Subflow element, and then save the changes.
        
        If you modify this label and API name, make sure that you update all references to it within the flow.
    6. Save the changes.
5. Activate the flow.

## Check Collections Rep Availability on Call Completion

When a Collections rep closes an assigned call, the flow runs a subflow that checks if at least one rep is online and available to create a Collections Rep Availability Event. Clone, customize, and activate the flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Check Collections Rep Availability on Call Completion**.
3. From the action menu, click **Save As New Flow**.
4. Edit the flow to update the Subflow element that calls the Create Collections Rep Availability Event flow. Update this reference to use the label of the cloned Create Collections Rep Availability Event flow.
    1. Find the Subflow element that calls the flow, Create Collections Rep Availability Event. Make sure you note the label and API name of this Subflow element.
    2. Delete this element and re-insert the Subflow element in the same position.
    3. Click the newly added Subflow element.
    4. Search for the label of the cloned Create Collections Rep Availability Event flow, and select it.
    5. Enter the exact label and API name that you copied earlier in step a for the new Subflow element, and then save the changes.
        
        If you modify this label and API name, make sure that you update all references to it within the flow.
    6. Save the changes.
5. Activate the flow.

## Check Collections Rep Availability On Voice Call Readiness

When a Collections rep is eligible to take a voice call, and creates a Collections Reps Availability Event by checking if at least one Collections Rep is online and available. Clone, customize, and activate the flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Check Collections Rep Availability On Voice Call Readiness**.
3. From the action menu, click **Save As New Flow**.
4. Edit the flow to update the Subflow element that calls the Create Collections Rep Availability Event flow. Update this reference to use the label of the cloned Create Collections Rep Availability Event flow.
    1. Find the Subflow element that calls the flow, Create Collections Rep Availability Event. Make sure you note the label and API name of this Subflow element.
    2. Delete this element and re-insert the Subflow element in the same position.
    3. Click the newly added Subflow element.
    4. Search for the label of the cloned Create Collections Rep Availability Event flow, and select it.
    5. Enter the exact label and API name that you copied earlier in step a for the new Subflow element, and then save the changes.
        
        If you modify this label and API name, make sure that you update all references to it within the flow.
    6. Save the changes.
5. Edit the Start element, and Set the Service Presence Status ID field to the ID of the Available for Voice status. To get the status ID:
    1. From Setup, in the Quick Find box, find and select **Presence Statuses**.
    2. Click **Available for Voice**.
    3. Copy the URL.
    4. Identify the Status ID by extracting the alphanumeric string that follows `%2F` prefix in the URL. For example, if the URL is `https://app.cumuluscloud.com/lightning/setup/ServicePresenceStatus/page?address=%2F0N5SB000000WzEr`, then the Status ID is 0N5SB000000WzEr.
6. Save the changes, and activate the flow.

## Update and Route Collection Campaign Call

The flow updates the voice call record with the collection plan details, and directs a voice call to a routing queue. Clone, customize, and activate the flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Update and Route Collection Campaign Call**.
3. From the action menu, click **Save As New Flow**.
4. Activate the flow.

## Initiate Collections Campaign Calls

The flow iterates over all collection plans linked to the actionable list, confirms Collections Rep availability, and initiates a Collections call. Clone, customize, and activate the flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Initiate Collections Campaign Calls**.
3. From the action menu, click **Save As New Flow**.
4. Enter a unique API name, and save the changes.
5. Provide values to these input variables.
    - actionableListId: The ID of the actionbale list that contains a set of collection plans identified for the call outreach activity.
    - campaignBatchSizeLimit: The total number of members allowed in a Collections Campaign batch. By default, this is set to 200.
    - campaignDurationInHours: The numerical value representing the maximum duration allowed for a Collections campaign, measured in hours. By default, this is set to 9.
    - routingQueueId: The ID of the routing queue that contains Collections voice calls.
    - contactCenterId: The ID of your Salesforce contact center set up for Amazon Connect.
    - contactFlowId: The ID of the contact flow—not the full Amazon Resource Name (ARN). Get this value from your Amazon Connect instance.
    - outboundPhoneNumber: The phone number used to make the outbound call, such as your Customer Service phone number claimed by your Amazon Connect instance.
    - queueId: The ID of the holding queue to which you want to transfer these outbound calls.
6. Schedule the flow by updating the start date, start time, and frequency in the start element.
7. Save the changes and activate the flow.
    
    A Collections campaign is created with the details provided, and starts the outbound calling activity for these campaign members.