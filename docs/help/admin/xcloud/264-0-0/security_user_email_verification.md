---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609013e962413cbb9993cd89c0092922b4c194b67b8e8388ca2525e3f7d8b4b5
title: Enable Salesforce to Send Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_email_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f46e77548cb032f251dd9eead9963c4ae75c035b08cbe713fd09245e35094a
description: Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.
products:
  - Security
release: "264"
---
# Enable Salesforce to Send Email

Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43613e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">To edit users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">Manage Internal Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">To manage DKIM keys, configure email deliverability, or configure authorized
            email domains:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">To modify authorized email domains:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43613e58 ">Email Administration</td>

        </tr>
      </tbody>
    </table>

- **[Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&release=264.0.0&type=5)**  
    To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.
- **[Considerations for Sending Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_considerations.htm&release=264.0.0&type=5)**  
    Review the recommended method for verifying your email-sending domains and considerations if you use a single email-sending domain in multiple orgs. Allowlist a Salesforce-owned email domain, and understand why email address verification is important to your security.
- **[Identify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&release=264.0.0&type=5)**  
    Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email.
- **[Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5)**  
    To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.
- **[Check the Verification Status of an Email-Sending Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&release=264.0.0&type=5)**  
    Salesforce requires both domain-level and user-level verification to send email. View the verification status of a domain that you own on the Deliverability Setup page.
- **[Get a List of Your Verified Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_domains_identify_verified.htm&release=264.0.0&type=5)**  
    To identify your verified email-sending domains, use Salesforce Object Query Language (SOQL) and Tooling API. Query your DomainKeys Identified Mail (DKIM) keys and your authorized email domains.
- **[Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5)**  
    Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.

#### See Also

- [Email Security](https://help.salesforce.com/s/articleView?id=xcloud.security_email.htm&release=264.0.0&type=5 "To enable Salesforce to send email, verify your email domains. And protect outbound communications with email security standards including Transport Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication (DMARC). And help your users complete the required verification of their email address and return email address in Salesforce.")