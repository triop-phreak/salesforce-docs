---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 630dcb1db0ff41aa5b57d51855abe2430988a564474a9df4bb26f2aecfb7bc5f
title: Customize the Headless Registration Email Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_headless_registration_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_headless_registration_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fff657c3178c5d448dc8bbe39f47b27a919df8c7e0e06d22589a139caa0963ac
description: When you configure headless registration for an off-platform app, you can customize the one-time password (OTP) email that users receive to verify their identity. Edit the default email template to match your company’s branding. Keep in mind that this email template is only for headless registration in an app outside of the Salesforce platform. It isn’t designed for users registering or logging in to an Experience Cloud site.
products:
  - Experiences
release: "264"
---
# Customize the Headless Registration Email Template

When you configure headless registration for an off-platform app, you can customize the one-time password (OTP) email that users receive to verify their identity. Edit the default email template to match your company’s branding. Keep in mind that this email template is only for headless registration in an app outside of the Salesforce platform. It isn’t designed for users registering or logging in to an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122096e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122096e67 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122096e67 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites**. Next to the Experience Cloud site for your Headless Identity implementation, click **Workspaces**.
2. Select **Administration**, and then select **Emails**.
3. Under Email Templates, next to One-Time Password for Headless Registration, click ![lookup magnifying glass](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lookup.png), and then select **Experience Cloud: One-Time Password Email for Headless Registration Verification**.
4. Save your changes.
5. To customize the email, edit the template.
    1. From Setup, enter Email Templates in the Quick Find box, and select **Classic Email Templates**.
    2. Next to Experience Cloud: One-Time Password Email for Headless Registration Verification, select **Edit**.
    3. Edit the text in the email body.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)
        
        Important Don’t remove `{!Verification_Code}`.
    4. To add more fields to the email, copy merge field values into the template. Under Available Merge Fields, select a field type, select a field, and then copy and paste the merge field value into the email body.
        
        For merge fields specific to Headless Identity, select **Network Member Fields** for the field type.
        
        ![Headless Identity merge fields for the headless registration email template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/headless_registration_email_fields.png)
    5. Save your changes.