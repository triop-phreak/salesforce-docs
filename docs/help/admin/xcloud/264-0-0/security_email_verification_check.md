---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139ae8955a1b35b6fa80a2fd2d3256b3ec4af4be67f3feffbfc626ccb43bf22f
title: Check the Verification Status of an Email-Sending Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_verification_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac9edacb27ba23f275443883b18969a26fa18efbbe69d5b54f0fb6d27a1edb88
description: Salesforce requires both domain-level and user-level verification to send email. View the verification status of a domain that you own on the Deliverability Setup page.
products:
  - Security
release: "264"
---
# Check the Verification Status of an Email-Sending Domain

Salesforce requires both domain-level and user-level verification to send email. View the verification status of a domain that you own on the Deliverability Setup page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13634e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13634e38 ">To configure email deliverability:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13634e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

To check the domains configured in your org, use Developer Console. See [Get a List of Your Verified Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_domains_identify_verified.htm&release=264.0.0&type=5 "To identify your verified email-sending domains, use Salesforce Object Query Language (SOQL) and Tooling API. Query your DomainKeys Identified Mail (DKIM) keys and your authorized email domains.").

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Deliverability**.
2. In the Domain Verification section, for Email-sending domain, enter your domain, such as example.com or sub-domain.example.com.
3. Click **Check Verification**.
    
    The results are shown below the domain name.
    
    Here’s an example of the result when the domain requires verification.
    
    ![Result when a domain isn’t verified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/domain_verification_check_not_verified.png)
    
    And here’s an example of the result when the domain is verified.
    
    ![Result when a domain is verified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/domain_verification_check_verified.png)

Your domain’s status is one of these values.

- Domain Verified: Salesforce can send user-authored and system-generated emails from this domain. The results show the specific verification method.
- Domain Not Verified: Email delivery fails for user-authored and system-generated emails with this domain in the From address, regardless of whether the email address is verified.
    
    To send email from this domain, add an active DKIM key or a verified authorized email domain.
- Domain Temporarily Exempted: Salesforce added this domain to a temporary allowlist of email-sending domains that were previous used in this org. To know when that allowlist expires in your org, see [Mandatory Sending-Email Domain Verification Timeline](https://help.salesforce.com/s/articleView?id=005316660&type=1&language=en_US).
    
    To continue sending email from this domain, add an active DKIM key or a verified authorized email domain.
- Domain Exempted: Salesforce can use this domain in the From address to send user-authored and system-generated emails. Because this is a Salesforce-owned or public email service domain, it doesn't require an active DKIM key or a verified authorized email domain.

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")
- [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.")
- [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.")
- [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.")