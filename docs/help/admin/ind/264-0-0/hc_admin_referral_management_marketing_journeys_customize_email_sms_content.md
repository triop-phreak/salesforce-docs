---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e9dca61d4c4f8a5e5136bb39379b1ed17b517d018c384ab46540183078b1d4b
title: Customize Email and SMS Content in the Marketing Content Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_customize_email_sms_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_customize_email_sms_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25834072bcc1323757312fa2b75799adea86cc554279c35c3a9bfa86fb5c561f
description: To customize the shipped templates to your organization's tone and contact instructions, edit and publish the content in the Marketing Content Workspace, and then activate each flow.
products:
  - Health
release: "264"
---
# Customize Email and SMS Content in the Marketing Content Workspace

To customize the shipped templates to your organization's tone and contact instructions, edit and publish the content in the Marketing Content Workspace, and then activate each flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with the Agentforce for Health and Marketing Cloud add-on licenses.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d224383e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224383e79 ">To edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224383e79 ">Marketing Cloud content admin permissions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224383e79 ">To activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224383e79 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement, go to **Marketing** > **Content** > **Content Workspace For Marketing Cloud**.
2. Open the deployed **Appointment Management Emails And SMS** content.
3. Customize the email templates for appointment reminders, confirmations, and cancellations. Include your organization's contact instructions and reschedule guidance.
4. Customize the SMS templates for reminders and any confirmation or cancellation notifications you send.
5. Publish each template.
6. In Setup, find and select **Flows**, and open each Appointment Management flow (reminder, confirmation, cancellation).
7. In each flow, verify that the merge data resolves correctly for a test appointment.
8. In each flow, manually select the required subscription (Email or SMS) that you created during prerequisites.
9. Save and activate each flow.