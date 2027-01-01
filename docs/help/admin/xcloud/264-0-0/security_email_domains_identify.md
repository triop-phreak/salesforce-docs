---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d89fe4296532b3057ce32e0a5fb2ec29e475a7047786ff864fb65d744ff99f07
title: Identify Your Email-Sending Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_domains_identify.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b5820b2af26ad759fcac2eafff203cee34a83c00cbc8a1a069bb1e7dfbc573e
description: Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email.
products:
  - Security
release: "264"
---
# Identify Your Email-Sending Domains

Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77748e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77748e60 ">To see User Email Domains in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77748e60 ">Email Administration or Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Get a list of your active users’ email domains from the User Email Domains page in Setup.
    1. From Setup, in the Quick Find box, enter User Email Domains, and then select **User Email Domains**.
    2. Click **List Domains** to populate the table.
        
        ![The User Email Domains list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/user_email_domains.png)
        
        The table shows each unique domain used in active users’ email addresses and return email addresses, along with the count of verified and unverified addresses for each domain.
        
        To minimize the performance impact of running the related query, the list is populated only when you click **List Domains**.
2. Identify other email-sending domains.
    
    With these features, Salesforce sends email from addresses that aren’t user email addresses. Add the email domains for these addresses to your list.
    
    - [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US).
    - If you use Email-to-Case, your [routing addresses](https://help.salesforce.com/s/articleView?id=service.customizesupport_configuring_routing_addresses.htm&type=5&language=en_US).
    - If you use Experience Cloud, your sites’ [sender email addresses](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).

To ensure email delivery from Salesforce, cross-check the final list of email-sending domains against your DomainKeys Identified Mail (DKIM) keys and authorized email domains. See [Get a List of Your Verified Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_domains_identify_verified.htm&release=264.0.0&type=5 "To identify your verified email-sending domains, use Salesforce Object Query Language (SOQL) and Tooling API. Query your DomainKeys Identified Mail (DKIM) keys and your authorized email domains.").

If the User Email Domains list includes a legitimate email-sending domain that you can’t verify, turn on a Deliverability setting. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")
- [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&release=264.0.0&type=5 "To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.")