---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5dacdbc78624676dc20a7e867abc73774d31a5904c6c25e46220662a70784ac
title: Trialforce Branded Email Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/trialforce_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.trialforce_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2bfb8186fe89577378f82a0803b659112cb82032e3cee978323fbe3064a85ab
description: Trialforce Email Branding allows you to modify system-generated emails so that they appear to come from your company rather than from Salesforce. Trialforce Email Branding only applies to users who sign up for your application through Trialforce.
products:
  - Salesforce Platform
release: "264"
---
# Trialforce Branded Email Sets

Trialforce Email Branding allows you to modify system-generated emails so that they appear to come from your company rather than from Salesforce. Trialforce Email Branding only applies to users who sign up for your application through Trialforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d676e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d676e66 ">To manage Trialforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d676e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Each Trialforce source organization comes with a standard set of email notifications that are sent to customers. For example, customers get an email notification when they first sign up, or when they reset their password. You don't have to rewrite all of these system-generated emails yourself. Just provide the values for the fields and the system takes care of the rest.

- **[Edit Trialforce Branded Email Set](https://help.salesforce.com/s/articleView?id=platform.trialforce_email.htm&release=264.0.0&type=5)**  
    Each Trialforce source organization comes with a standard set of email notifications that are sent to customers.

## Edit Trialforce Branded Email Set

Each Trialforce source organization comes with a standard set of email notifications that are sent to customers.

1. Log in to your Trialforce Management Organization (TMO).
2. Verify your email-sending domain by either creating a DomainKeys Identified Mail (DKIM) key or setting up an authorized email domain. See [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&type=5&language=en_US) for instructions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-apps-264-0-0-production-enus/17c1ccfc-6264-476b-8fbb-142f347e282a/images/icon_note.png)
    
    Note This requirement was introduced in July 2026. If you created a branded email set before July 2026, you must retroactively verify your email-sending domain.
3. From Setup, in the Quick Find box, enter Branding, select **Branding**, and then click **Email Sets**.
4. Click **New Email Set** or **Edit** next to an existing email set.
5. Fill in the fields with your company info.
6. In the Preview Emails area, click through the different types of generated emails and make sure they read correctly.
7. Click **Save**.
8. If you're ready to make these emails available to your Trialforce source organizations, click **Publish**. Otherwise your changes are saved and you can publish later.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-apps-264-0-0-production-enus/17c1ccfc-6264-476b-8fbb-142f347e282a/images/icon_important.png)
    
    Important When you publish a branded email set, you can no longer delete it. You can only delete an email set if it has never been published.

To check whether a published email set has a verified email-sending domain, review the Verified Email Domain field in Setup for Branded Email Sets. For any email sets that don’t have the Verified Email Domain field checked, [verify the associated email-sending domain](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&language=en_US). This field is available starting Winter ’27.