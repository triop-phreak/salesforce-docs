---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d96e2fb5e7c3de706cc5984d4d3d4e46b3f8ac68dd08ef9c79fd0df91cc3b8
title: Share a Financial Deal Using the Manage Participants Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_share_deal_using_manage_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_share_deal_using_manage_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b729949130ab81a09f31a55ee06701b655906bfdf8d6599d994f389cb54f4bc
description: When you add the Manage Participant component to a financial deal record page, deal teams can add multiple users or groups as participants to the record. And they can assign roles from within the component. The component also provides a suggested list of users or groups to add to the record.
products:
  - Financial Services
release: "264"
---
# Share a Financial Deal Using the Manage Participants Component

When you add the Manage Participant component to a financial deal record page, deal teams can add multiple users or groups as participants to the record. And they can assign roles from within the component. The component also provides a suggested list of users or groups to add to the record.

### Required Editions

Ensure that compliant data sharing is enabled for the Financial Deal object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167554e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167554e72 ">To share a financial deal using the Manage Participants component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167554e72 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC
                Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the Manage Participants component to the financial deal record page.
    1. On the financial deal record page, click the Setup icon, and select **Edit Page**.
    2. Drag the Manage Participants component to the page layout.
    3. Save your changes.
2. Configure the suggestions list.
    
    You can configure the component then select participant types. Users or groups from these types appear as suggestions.
    
    1. From the financial deal record page, click the Setup icon, and select **Edit Page**.
    2. Click anywhere on the Manage Participants component to select it.
    3. In the properties pane, under Participant Types for Suggestion List, click **Select**.
    4. Move the required participant types to the Selected list, and click **OK**.
    5. Save your changes.
        
        For sharing financial deals, the Manage Participant component supports only Account participants as participant types for the suggestion list.
3. Add users or groups as participants.
    1. From a financial deal record page, on the Manage Participants component, click **Add**.
    2. Search for and select users or groups, or select them from the Suggested Users or Groups section.
    3. Click **Next**.
    4. Select a participant role for every user or group, enter comments, and select **Active**.
    5. Click **Finish**.
    6. Save your changes.