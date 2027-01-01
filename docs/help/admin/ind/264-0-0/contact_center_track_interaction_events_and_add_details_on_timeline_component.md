---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d3035dac860a709365de3734ed030d32691cf3da36d7b7dc90f771dbb5a946d
title: Track Interaction Events on the Contact Center’s Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/contact_center_track_interaction_events_and_add_details_on_timeline_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.contact_center_track_interaction_events_and_add_details_on_timeline_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc597d2ca47c194dfa9ce3a3cbbd93d3a4ee7e38811b71b43f7b2e9a48e2af5b
description: The enhanced timeline helps you visualize interactions that occur between the member and the contact center agent or service agent. See details of topics discussed and when case records are created or updated.
products:
  - Health
release: "264"
---
# Track Interaction Events on the Contact Center’s Timeline

The enhanced timeline helps you visualize interactions that occur between the member and the contact center agent or service agent. See details of topics discussed and when case records are created or updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224873e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224873e66 ">To use the Contact Center for Health Cloud: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224873e66 ">Manage Contact Center for Health Cloud</td>

          </tr>
        </tbody>
      </table>

You can also create cases, add engagement topics, and interactions directly from the timeline. Additionally, select date ranges to view a specific period in the timeline, and filter the timeline to view cases, engagement topics, or interactions.

1. From the App Launcher, find and select **Contact Center**.
2. On the Timeline, click **New** and choose the type of record to create.
3. Add details of an engagement interaction with a member.
    1. Enter a start date and end date for the interaction.
    2. Indicate if the attendee is verified.
    3. Select a communication channel.
    4. Indicate if the attendee is authenticated.
    5. Select the sentiment recorded in the interaction.
    6. For Context, select a visit or service appointment record.
    7. Select the type of interaction.
    8. Select a status.
    9. Save your changes.
4. Create a case for the member.
    1. Select the type of case and click **Next**.
    2. Select the contact name.
    3. Select the status.
    4. Select the type of case. For example, select if it's a problem, feature request, or question.
    5. Select the case origin and case reason.
    6. Select a priority level for the case.
    7. Enter the subject, description, and internal comments.
    8. Add details of web information such as web name, phone, email, and company.
    9. Select **Send notification email to contact**.
    10. Save your changes.
5. Add details for an engagement topic.
    1. Select an Engagement Interaction record.
    2. Select a topic. For example, select the case object and then select the case record you created in the previous step.
    3. Enter a name for the Topic record.
    4. Enter a name of the process executed during the engagement interaction.
    5. Select a process type.
    6. Select the status of the process.
    7. Add a summary of the engagement interaction.
    8. Save your changes.

#### See Also

- [_Salesforce Help_: Enhanced Timeline for the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enhanced_timeline_for_the_contact_center.htm&type=5&language=en_US)