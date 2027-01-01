---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9907913d61b4c8521dbfbd1ea4a2dd18d77bdfe00acd865a20eab0a5985bf223
title: Share an Interaction Summary Using the Manage Participants Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_share_interaction_summary_using_manage_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_share_interaction_summary_using_manage_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2a5b881ce2cbf2ec47e650e0d89b31d3f499d3cb6c72e61981f3c0230192474
description: When you add the Manage Participant component to an interaction summary record page, bankers and financial advisors can add multiple users or groups as participants to the record. And they can assign roles from within the component. The component also provides a suggested list of users or groups to add to the record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Share an Interaction Summary Using the Manage Participants Component

When you add the Manage Participant component to an interaction summary record page, bankers and financial advisors can add multiple users or groups as participants to the record. And they can assign roles from within the component. The component also provides a suggested list of users or groups to add to the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2161e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2161e64 ">To share an interaction summary using the Manage Participants
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2161e64 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

- Turn on compliant data sharing for CRM users for the**Interaction Summary** object.
- Select **Participant Roles** and then create participant roles with default access levels for sharing interaction summaries.

1. Add the Manage Participants component to the interaction summary record page.
    1. On the interaction summary record page, click the Setup icon.
    2. Select **Edit Page**.
    3. Drag the Manage Participants component onto the page layout.
2. Configure the component, and then select participant types.
    
    1. Click anywhere on the Manage Participants component to select it.
    2. In the properties pane, under Participant Types for Suggestion List, click **Select**.
    3. Move the required participant types to the Selected list, and then click **OK**.
    4. Save your changes.
    
    The Manage Participant component supports Account participants, Partner Account participants, Interaction participants, Interaction Attendees, Financial Deal participants, and Opportunity participants as suggestions to share interaction summary records. Users or groups from these types appear as suggestions.
3. Add users or groups as participants.
    1. On an interaction summary record page, on the Manage Participants component, click **Add**.
    2. Search for and select users or groups, or select them from the Suggested Users or Groups section.
    3. Click **Next**.
    4. Select a participant role for every user or group, enter comments, and then select **Active**.
    5. Click **Finish**.
    6. Save your changes.