---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15b49fe56706919912c6c60037898d3bc123f55db1a697fa7a336b26f746b3a7
title: Configure an App Action on an Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_app_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_app_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95a83e083243b5050d4f9c638c28702fd812071efb447e190ce64e0b8c26ac12
description: Configure a Custom Action to open an external app from the Account record page without switching apps.
products:
  - Life Sciences
release: "264"
---
# Configure an App Action on an Account Record Page

Configure a Custom Action to open an external app from the Account record page without switching apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29275e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29275e66 ">To configure Custom Actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29275e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

App Actions open external apps installed on the Life Sciences Cloud mobile app device using a Uniform Resource Identifier (URI). Common examples include:

- `slack://open`. Opens Slack
- `calshow://`. Opens iOS Calendar
- `photos-redirect://`. Opens iOS Photos
- `contacts://`. Opens iOS Contacts
- `mobilenotes://`. Opens iOS Notes
- `tel://phonenumber`. Opens iOS Phone

1. From Setup, open **Object Manager**, select **Account**, click **Buttons, Links, and Actions**, and click **New Action**.
2. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Object Name | Account |
    | Action Type | Lightning Web Component |
    | Lightning Web Component | helloWorld |
    | Label | Photos |
    | Name | iOS\_Photos |
3. From the Admin Console, select **Quick and Custom Action Administration**, click **Custom Actions**, and click **New**.
4. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Label | iOS Photos |
    | Name | iOS\_Photos |
    | Entity Type | SObject |
    | Action Type | App |
    | Target Type | External |
    | Action Target | `photos-redirect://` |
    | Quick Action | iOS\_Photos |
    | Entity Name | Account |