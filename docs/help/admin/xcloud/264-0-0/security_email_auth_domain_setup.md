---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d278238f3a1b5fe050abb5c5d077dbe96bfd323c9b8435c187019a879fae9c6
title: Set Up an Authorized Email Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_auth_domain_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffee4671170ec14da395fcc095faa6efa16186a1ce945af9c005aeb622d26810
description: Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.
products:
  - Security
release: "264"
---
# Set Up an Authorized Email Domain

Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format `name@example.com`, set up an authorized email domain for `example.com`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94047e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94047e68 ">To modify authorized email domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94047e68 ">Email Administration</td>

          </tr>
        </tbody>
      </table>

Salesforce recommends DomainKeys Identified Mail (DKIM) for email domain verification and improved email delivery. Authorized email domains validate ownership of your email-sending domains when you can't configure DKIM. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification. To determine when to use DKIM keys, authorized email domains, or both, see [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.").

1. Add and verify an authorized email domain. Verification requires a TXT record in DNS. See [Verify an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5 "To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.").
    
    If the authorized email domain is already verified, continue to the next step.
2. To edit an authorized email domain, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Authorized Email Domains**. Then click **Edit** next to the authorized email domain.
3. To configure address verification requirements for this domain, select an option for Require Address Verification to Send Email.
    
    Always is the default value. If DKIM-based address verification is configured in Deliverability, an active DKIM key verifies new user and new organization-wide email addresses on its domain. DKIM verifies these addresses even when Always is selected.
    
    To use this authorized email domain to satisfy address verification requirements, see [Use a verified domain for user-level email verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "For each authorized email domain, you can require email address verification only when users change their email address, or disable address verification entirely. The authorized email domain setting applies to user email addresses, return email addresses, and organization-wide email addresses that use that domain.").
4. To prepare this domain for import into sandboxes, in production, select **Allow copy to sandbox**.
    
    You can only edit this field in production.
    
    You can select "Allow copy to sandbox" for unverified domains, but you can only import an authorized email domain into a sandbox when the domain is verified.
    
    For more information, see [Copy Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5 "Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with \"Allow copy to sandbox\" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.").
5. Save your changes.

#### See Also

- [Authorized Email Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domains.htm&release=264.0.0&type=5 "Both DomainKey Identify Mail (DKIM) keys and authorized email domains verify ownership of your email-sending domains. Salesforce recommends DKIM because it also improves email delivery. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification.")
- [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.")
- [Verify an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5 "To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.")
- [Copy Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5 "Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with \"Allow copy to sandbox\" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.")