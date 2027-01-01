---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f298366bf4e2f9dab3bfb823c2e813f1f242a3bfb7eb117b20934154f1298c
title: Set Up an Org-Wide Email Address for Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_deploy_create_org_wide_email_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_org_wide_email_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231e53f553b47816437e2a16b0b9f8e9e0815995587f87c4093031ed20da613e
description: To send emails from Flow Approval Processes, create an org-wide email address.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Set Up an Org-Wide Email Address for Flow Approval Processes

To send emails from Flow Approval Processes, create an org-wide email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251462e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251462e64 ">To edit process automation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251462e64 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

Flow approval processes send email notifications from the Automated Process User Email Address specified in Process Automation Settings. If you don't specify this setting, Salesforce looks for an organization-wide email address with a purpose of Default No-Reply Address. If that doesn't exist, Salesforce uses any verified organization-wide email address. If no organization-wide email address exists, Salesforce uses the email address of the user running the flow approval process. If the orchestration run associated with the flow approval process runs in system context without a user, Salesforce doesn't send the email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you have an existing org-wide email address with a purpose of User Selection and Default No-Reply Address, you don’t have to set up a new one, but make sure you’ve specified it as your Automated Process User Email Address in Process Automation Settings in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

To send email from Salesforce, Flow Approval Processes requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US) .

1. From Setup, in the Quick Find box, enter organization, and then select **Organization-Wide Address**.
2. Click **Add**.
3. Fill in the Organization-wide address form.
    1. For Display Name, enter a name that labels your org-wide address.
        
        Recipients see this name in their inboxes, but this address doesn't respond to replies. Use a descriptive name that sets clear expectations.
    2. For Email Address, enter a company email address that can be used as the **From Address** in your email.
    3. For Purpose, select **User Selection and Default No-Reply Address**.
    4. Select **Allow All Profiles to Use this From Address**.
    5. Save your work.
4. View your org-wide address and the status, which reads Verification Request Sent.
5. Go to where you can access email from the address that you specified in the Email Address field.
6. When Salesforce sends an email to the company address you entered previously, approve and verify the company email address.
7. Go back to Salesforce, and check to make sure that the status of your address is Verified.
8. From Setup, in the Quick Find box, enter automation settings, and then select **Process Automation Settings**.
9. For Automated Process User Email Address, specify your org-wide email address.
10. Save your changes.

Activate your flow approval process.