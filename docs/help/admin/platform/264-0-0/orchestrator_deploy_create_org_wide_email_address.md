---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ea6f9804ebd74f98f0907996071156911672455596802c7731c7c8bf86dde7
title: Set Up an Org-Wide Email Address for Orchestrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_deploy_create_org_wide_email_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_deploy_create_org_wide_email_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6270fa14f109dbcc8753c0f4be14a8e974b8e9507dafab74fabb7476399703fe
description: To send emails from Flow Orchestration, create an org-wide email address.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Set Up an Org-Wide Email Address for Orchestrations

To send emails from Flow Orchestration, create an org-wide email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

Orchestrations send email notifications from the Automated Process User Email Address specified in Process Automation Settings. If you don't specify this setting, Salesforce looks for an organization-wide email address with a purpose of Default No-Reply Address. If that doesn't exist, Salesforce uses any verified organization-wide email address. If no organization-wide email address exists, Salesforce uses the email address of the user running the orchestration. If the orchestration is running in system context without a user, Salesforce doesn't send the email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you have an existing org-wide email address with a purpose of User Selection and Default No-Reply Address, you don’t have to set up a new one, but make sure you’ve specified it as your Automated Process User Email Address in Process Automation Settings in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

To send email from Salesforce, Flow Orchestration requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US) .

1. From Setup, in the Quick Find box, enter Email, and select **Organization-Wide Address**.
2. Select **Add**.
3. Fill in the Organization-wide address form.
    1. For **Display Name**, enter a name that labels your org-wide address.
        
        Recipients see this name in their inboxes, but this address doesn't respond to replies. Use a descriptive name that sets clear expectations.
    2. For **Email Address**, enter a company email address that can be used as the **From Address** in your email.
    3. For Purpose, select **User Selection and Default No-Reply Address**.
    4. Select **Allow All Profiles to Use this From Address**.
    5. Save your work.
4. View your org-wide address and the status, which reads **Verification Request Sent**.
5. Navigate to the email address you specified in the Email Address field.
6. When Salesforce sends an email to the company address you entered previously, approve and verify the company email address.
7. Navigate back to Salesforce, and check to make sure that the status of your address is **Verified**.
8. From Setup, in the Quick Find box, enter automation settings, and then select **Process Automation Settings.**.
9. For Automated Process User Email Address specify your org-wide email address.
10. Save your changes.

Activate your orchestration.