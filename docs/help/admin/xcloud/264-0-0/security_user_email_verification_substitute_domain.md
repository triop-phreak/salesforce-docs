---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41997ce63930861f219bad35e67f7f5d81ea2b8ae5f558cb7fdec3078eca6196
title: Send Email for Users with Unverified Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_email_verification_substitute_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3647532c5aa96820bff435fff970fa9942cc9c57797f7ee7877592059100117a
description: Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.
products:
  - Security
release: "264"
---
# Send Email for Users with Unverified Domains

Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.

These features have no impact on email addresses that end in @gmail.com, @hotmail.com, or @outlook.com, nor on email sent with Salesforce Free Suite or in trial orgs with the salesforce-free-mailsend.com domain. For more information, see [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&release=264.0.0&type=5 "To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.").

## Specify an Org-Wide From Address for Email Sent for Users with Unverified Domains

On the Deliverability page in Setup, choose whether to send email for users with unverified email domains. Then select the organization-wide email address to use as the From address in the email header. These settings apply across your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39814e91">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39814e91 ">To configure email deliverability:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39814e91 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

This feature also applies to system-generated emails and emails sent via shared email accounts, such as organization-wide email addresses, with an unverified domain.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Deliverability**.
2. Select **Use a substitute email address for unverified domains** (1), and then save your changes.
    
    ![Settings in the “Email Domain Verification” section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/substitute_unverified_domains.png)
    
    ”Use a substitute email address for unverified domains” is enabled by default.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)
    
    Important If you disable this feature, Salesforce no longer sends email from unverified domains. In some cases, users get no message and can believe that the email was sent when it was dropped.
3. For Substitute Email Address (2), select the organization-wide email address to use as the From address.
    
    Only organization-wide email addresses that meet all of these conditions appear in the list.
    
    - The email domain—the part after the at (@) symbol—is verified
    - The email address is verified
    - “Allow All Profiles to Use this From Address” is enabled on the organization-wide email address
    
    When users with an unverified email domain send email from Salesforce, the From field can show either their Salesforce email address or the substitution email address.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip To reduce the risk of impersonation fraud, configure and select an organization-wide email address for this specific purpose. For example, if your domain is example.com, use unverified.email@example.com or email@unverified.example.com. See [Considerations for Using Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_addresses_considerations.htm&type=5&language=en_US).
    
    If no organization-wide email address is selected, Salesforce sends the email from email@UniqueId.sfcustomeremail.com, where UniqueId is your org ID or Experience Cloud site ID.

### Send Experience Cloud Site Users with Unverified Domains with the Site Sender Email Address

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39814e227">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39814e227 ">To customize or publish an Experience Cloud site:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39814e227 ">
                  <ul>
                    <li>Create and Set Up Experiences AND View Setup and Configuration AND be a
                      member of the site<p>OR</p>
                    </li>

                    <li>View Setup and Configuration AND be a member of the site AND have
                      appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access</a></li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

For each Experience Cloud site, specify whether to use the Sender Email Address to send email for users with unverified email domains. The site-specific setting overrides the Deliverability settings in Setup and applies even when “Use a substitute email address for unverified domains” is disabled.

No equivalent option is available for Salesforce Sites.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Next to your site name, click **Workspaces**.
3. Go to **Administration**, and then select **Emails**.
4. Select **Enable Email Domain Substitution** (1), and then save your changes.
    
    ![Experience Cloud site email options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/exp_cloud_domain_sub.png)

When a user logs in to that site and sends email, Salesforce uses the name and address in your site's Sender Email Address field (2).

If Enable Email Domain Substitution is disabled, or if the Sender Email Address for the site isn’t verified or uses an unverified domain, then the Deliverability page settings apply instead. See [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

In our example org, the “Substitute unverified email-sending domains” Deliverability option is enabled. An active DomainKeys Identified Mail (DKIM) key exists for example.com. However, mail.example.com has no active DKIM key and no verified entry on the Authorized Email Domain list in Setup. The organization-wide email address for the Support profile is support@mail.example.com with a display name of Example Support, and an admin verified that email address.

Enable Domain Substitution is enabled for the “store” Experience Cloud site with Sender Email Address web.customer@example.com. However, Enable Domain Substitution is disabled for the “jobs” Experience Cloud site.

When no Substitute Email Address is selected on the Deliverability page, here are the email header values for email sent from Salesforce. All users verified their email address.

- User 1: An internal user, Vera Lee, with email address vLee@mail.example.com.
    - From: `"Vera Lee" email@orgId.sfcustomeremail.com`
    - Reply-to: `"Vera Lee" vLee@mail.example.com`
- User 2: An internal user with the “Support” profile selects the `support@mail.example.com` email address as the From address when sending an email.
    - From: `"Example Support" email@orgId.sfcustomeremail.com`
    - Reply-to: `"Example Support" support@mail.example.com`
- User 3: An Experience Cloud site user, Oscar Jackson, with email address Oscar.Jackson\_54@yahoo.com, who logs in to the “store” Experience Cloud site.
    - From: `"Oscar Jackson" web.customer@example.com`
    - Reply-to: `"Oscar Jackson" Oscar.Jackson_54@yahoo.com`
- User 4: Oscar Jackson, who logs into the “jobs” Experience Cloud site.
    - From: `"Oscar Jackson" email@siteId.sfcustomeremail.com`
    - Reply-to: `"Oscar Jackson" Oscar.Jackson_54@yahoo.com`

An admin then selects the verified organization-wide email address email@example.com, with a display name of Example Company, as the Substitute Email Address on the Deliverability page. Here are the updated email header values for email sent from Salesforce for the same users.

- User 1: An internal user, Vera Lee, with email address vLee@mail.example.com.
    - From: `"Vera Lee" email@example.com`
    - Reply-to: `"Vera Lee" vLee@mail.example.com`
- User 2: An internal user with the “Support” profile selects the `support@mail.example.com` email address as the From address when sending an email.
    - From: `"Example Company" email@example.com`
    - Reply-to: `"Example Support" support@mail.example.com`
- User 3: An Experience Cloud site user, Oscar Jackson, with email address Oscar.Jackson\_54@yahoo.com, who logs in to the “store” Experience Cloud site.
    - From: `"Oscar Jackson" web.customer@example.com`
    - Reply-to: `"Oscar Jackson" Oscar.Jackson_54@yahoo.com`
- User 4: Oscar Jackson, who logs into the “jobs” Experience Cloud site.
    - From: `"Oscar Jackson" email@example.com`
    - Reply-to: `"Oscar Jackson" Oscar.Jackson_54@yahoo.com`

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")