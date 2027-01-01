---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61ce1573d20060153457bdfe230e7fd6b5dae398ee00b26018816423f7034656
title: Notify Your Users in Microsoft Teams with Flows (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_setup_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 466e5eb8e5da339a3e7c750e6733bd0d7be3ef801d4a7bce7f70a24385312972
description: Use a flow to send Salesforce notifications to your users' Microsoft Teams activity feeds. A notification shows a record card that users can update in Teams, or a button that opens a page in Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Notify Your Users in Microsoft Teams with Flows (Beta)

Use a flow to send Salesforce notifications to your users' Microsoft Teams activity feeds. A notification shows a record card that users can update in Teams, or a button that opens a page in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1055e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1055e78 ">To create, edit, and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1055e78 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Alert your users to the changes that matter to them, like an opportunity that moves to a new stage or a new case on a key account. Choose the flow action that fits the notification.

- **Notify Through Microsoft Teams (Record)** shows a card with the record's compact layout. Users update the record's fields from the card. To change which fields appear, edit the object's compact layout.
- **Notify Through Microsoft Teams (Button)** includes a button that opens a Salesforce URL.

1. In Flow Builder, create a flow, such as a record-triggered flow.
2. Set entry conditions so that the flow sends a notification only when it matters, not every time a record is saved.
3. Add the **Notify Through Microsoft Teams (Record)** or **Notify Through Microsoft Teams (Button)** action.
4. Set the action's inputs.
    
    Both actions use these inputs.
    
      
    | Input | Required | Details |
    | --- | --- | --- |
    | Recipient IDs | Yes | A list of Salesforce user IDs for the users to notify. |
    | Notification Title | Yes | Plain text up to 80 characters. Longer titles are truncated. |
    | Message Body | Yes | Plain text or HTML, up to 1,000 characters after HTML encoding. The activity feed shows plain text. Longer text is truncated. |
    | Record ID | Record action only | The ID of the record that the card shows. |
    | Button Label | Button action only | Up to 36 characters. Longer text is truncated. |
    | Button Link | Button action only | A Salesforce URL, up to 500 characters. |
    
    The action fails if a recipient ID isn't a valid user ID, if the record ID isn't a valid ID, or if the button link isn't a valid Salesforce URL of up to 500 characters. When the action fails, the flow fails, and so does the action that triggered it, such as a record save.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_important.png)
    
    Important Merge fields in the notification title and message body resolve with the permissions of the flow's running user, not the recipient's. Make sure that notifications don't show recipients data that they can't access in Salesforce.
5. Save and activate the flow.

Users get notifications only after they connect their Salesforce account in Teams. Notifications sent before then aren't delivered. Notifications are also subject to rate limits. See [Salesforce for Microsoft Teams Limits and Considerations (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_considerations.htm&release=264.0.0&type=5 "Before you roll out Salesforce for Microsoft Teams, review its limits and learn which features work differently in Teams. Some of this behavior can change during the beta.").

You can also call these actions from Apex.