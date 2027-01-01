---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 392229043dc57d27ea75dc027360dfa602a408df0775ba091e4877533d3446e4
title: Set Up Time Sheets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_timesheets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_timesheets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e65944ac3613302049e058632b818d75a46bcbbd800bdee25f9f267eeff09d98
description: Before your mobile workers can start logging their hours using time sheets, lay down the foundation. Enable time sheets on the Field Service mobile app, set up an approval process, and customize time sheet fields.
products:
  - Field Service
release: "264"
---
# Set Up Time Sheets

Before your mobile workers can start logging their hours using time sheets, lay down the foundation. Enable time sheets on the Field Service mobile app, set up an approval process, and customize time sheet fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73131e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73131e72 ">To enable time sheets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73131e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Enable mobile time sheets.
    1. From Setup, enter Field Service Mobile Settings in the Quick Find box, then select **Field Service Mobile Settings**.
    2. Click **Edit** next to your Field Service Mobile Settings configuration.
    3. Select **Enable mobile time sheets**.
    4. Click **Save**.
2. Create an approval process.
    
    1. From Setup, enter Approval Processes in the Quick Find box, then select **Approval Processes**.
    2. Select **Time Sheet** from the dropdown menu.
    3. Click **Create New Approval Process** | **Use Jump Start Wizard**.
    4. [Create an approval process with the Jump Start Wizard](https://help.salesforce.com/s/articleView?id=platform.approvals_jump_start.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note When a mobile worker submits a time sheet, it initiates your approval process. If you don't have an approval process set up, workers can't submit their time sheets.
3. Customize fields for time sheets.
    1. In the Object Manager, enter Time Sheet in the Quick Find box, then select **Time Sheet**.
    2. Select **Page Layout** | **Time Sheet Layout**.
    3. Under Time Sheet Detail, add or remove fields. Up to four fields can be shown on the Field Service mobile app.
    4. Click **Save**.
4. [Create time sheet templates](https://help.salesforce.com/s/articleView?id=service.fs_create_timesheets.htm&release=264.0.0&type=5 "You can automatically create time sheets from a template so that service resources can track their time and work. Specify the time period each time sheet covers, such as a week or month, and track specific tasks, travel time, and break time. Time sheets are created one day before their start date. You can only create time sheets for service resources of the type Technician.").

Considerations for time sheets:

- Users can view up to 100 past time sheets offline on their mobile devices.
- The first field on Time Sheet Detail displays as the header. Three more fields can be displayed as details below the header.
- Sharing button isn’t available for time sheets.

- **[Create Time Sheet Templates](https://help.salesforce.com/s/articleView?id=service.fs_create_timesheets.htm&release=264.0.0&type=5)**  
    You can automatically create time sheets from a template so that service resources can track their time and work. Specify the time period each time sheet covers, such as a week or month, and track specific tasks, travel time, and break time. Time sheets are created one day before their start date. You can only create time sheets for service resources of the type Technician.