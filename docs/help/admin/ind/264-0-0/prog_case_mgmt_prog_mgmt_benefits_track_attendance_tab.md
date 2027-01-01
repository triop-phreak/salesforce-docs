---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de21aac88d506f7dd6f9924aad885dca84f0af069ddd6aa694c2048bbafd187d
title: Track Attendance from the Attendance Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_benefits_track_attendance_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_track_attendance_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23c2df12cb9b6a060e0b782d3abbbb7ebb65c423aef420f683e78f6298efb93d
description: Track the attendance status and disbursed quantity of benefits for participants from the Attendance tab on a benefit session record. Salesforce updates these benefit session values in the corresponding benefit disbursement records. Track attendance in the field with the Salesforce mobile app.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Track Attendance from the Attendance Tab

Track the attendance status and disbursed quantity of benefits for participants from the Attendance tab on a benefit session record. Salesforce updates these benefit session values in the corresponding benefit disbursement records. Track attendance in the field with the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7331e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7331e61 ">To track attendance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7331e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note To use benefit-specific fields when you track attendance, work with your Salesforce admin to create a field set to relate to the benefit. See [View Additional Benefit Disbursal Fields](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_track_attendance_fields.htm&release=264.0.0&type=5 "To view additional fields when you track attendance and create ad hoc benefit disbursements, select a field set that includes the fields that you want captured on the benefit disbursement for a specific benefit. For example, create a field set that includes the fields to assess the mental health of the participants or to verify whether a participant completed their homework that day. The fields from the field set appear on the Attendance tab on a benefit session and when creating a new ad hoc benefit disbursement.").

1. From the App Launcher, find and select **Benefit Sessions**.
2. Select a benefit session, and then click **Attendance**.
3. To update the attendance for one participant, in the Disbursement Status column for the attendee, click ![Pencil edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_pencil_icon.png), and then select a different status.
4. To update multiple participants to the same attendance status, perform these steps.
    1. Select the participants.
        
        If the recipient column is blank, specify an Account or Contact. If your organization doesn’t use Accounts or Contacts as the recipient, use the Benefit Disbursement field set. Add a lookup field for Program Enrollment or the object representing your recipient.
    2. In the Disbursement Status column, click ![Pencil edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_pencil_icon.png), and then select the status.
5. Review the Disbursed Quantity values, and if necessary, update them to reflect the actual quantity of the benefit that the participant received, based on their status. Salesforce pre-populates this field with the amount in the Default Benefit Quantity field on the benefit schedule.
    
    For example, if a participant attended 4 out of 8 hours of a benefit session, update the disbursed quantity to 4.
    
    ![Attendance tab showing updated status and benefit disbursements for a benefit session.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_prog_mgmt_markattendance.png)
6. Save your changes.

You can also track attendance in the field, in real-time, by using the Salesforce mobile app. Simply open the Program Management app to search for the benefit sessions and attendance information.

#### See Also

- [Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app.htm&language=en_US)