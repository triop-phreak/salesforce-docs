---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 945515e950b1033a1b9be3fac7e28ba38c64580a55594ab054d04692a0209665
title: Activate a DKIM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_dkim_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_dkim_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 649ae6d6a31ab4900d22acf44eeaad0a2d89aaea0aa35aff6f2bb25102c415e4
description: After you add a DomainKeys Identified Mail (DKIM) key in Setup and update your domain’s DNS records, wait for the DNS changes to apply across the internet before you activate the key.
products:
  - Security
release: "264"
---
# Activate a DKIM Key

After you add a DomainKeys Identified Mail (DKIM) key in Setup and update your domain’s DNS records, wait for the DNS changes to apply across the internet before you activate the key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93102e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93102e60 ">Manage DKIM keys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93102e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Verify the DKIM Key Is Ready for Activation

Before you activate a DKIM key, verify that the required CNAME records are published in DNS.

When DNS propagation is complete, you see a green circle with a white checkmark and confirmation message at the top of the DKIM Key Details page (1) and you can click the Activate button (2).

![DKIM Key Details page showing that DNS propagation is complete and Activate is available](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/dkim_details_activate.png)

If the completion message appears and Activate is available, the DKIM key is ready for activation. If not, [check for common issues](https://help.salesforce.com/s/articleView?id=xcloud.security_email_dkim_activate.htm&release=264.0.0&type=5 "If your DKIM key isn’t ready for activation and you updated the DNS records for your domain more than 72 hours ago, check the DNS records for your domain.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip To refresh the DKIM Key Details page, reload the page in your browser or reload the DKIM key list in Setup and click the key’s selector name.

## Activate the DKIM Key

When you can select Activate on the DKIM Key Details page, activate the key to start signing email from the domain. An active DKIM key also verifies that you own this email domain.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **DKIM Keys**.
2. Click **Edit** for the key.
3. Click **Activate**. Then, in the confirmation window, click **OK**.

For security, Salesforce rotates your DKIM keys every 30 days. When you activate your DKIM key, Salesforce creates a secondary, inactive DKIM key for the next rotation. The second CNAME record points to that key. See [Considerations for DKIM Keys](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_considerations_dkim.htm&release=264.0.0&type=5 "Before you create DKIM keys, understand their purpose and how DKIM key rotation and domain matching work.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note After you activate the DKIM key in Setup, no further action is required for key rotation.

## Use Active DKIM Keys for Address Verification

If a trusted integration or Salesforce admin manages users’ email addresses in Salesforce, you can bypass email address verification for addresses in a domain with an active DKIM key.

For more granular control over email address verification, use authorized email domains instead. See [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.").

## Troubleshoot Common DNS Issues That Prevent DKIM Key Activation

If your DKIM key isn’t ready for activation and you updated the DNS records for your domain more than 72 hours ago, check the DNS records for your domain.

1. If you can’t click the Activate button, reload the DKIM Key Details page first.
    
    This page isn’t automatically refreshed.
2. If you still can’t click the Activate button, verify that the CNAME records match the values on the DKIM Key Details page exactly.
    
    To check a DNS CNAME record, run a command-line tool such as `nslookup` or `dig`, or use an online DNS lookup tool.
    
    These common errors can prevent activation of a DKIM key. Work with your DNS provider to update any incorrect records.
    
    - The CNAME record contains a typo.
    - Only one of the two required CNAME records is published in DNS for your domain.
    - The DNS record uses a different domain from the key. For example, if the DKIM key is for the sales.example.com domain:
        
        Correct:
        
        ```
        example-sf-a._domainkey.sales.example.com IN CNAME example-sf-a.k4tyd2.custdkim.salesforce.com
        ```
        
        Incorrect:
        
        ```
        example-sf-a._domainkey.example.com IN CNAME example-sf-a.k4tyd2.custdkim.salesforce.com
        ```
        
        The domain name in the CNAME record’s name must exactly match the Domain in the DKIM key, including all subdomains.
    
    These record-value errors also prevent activation of a DKIM key. These issues can occur because DNS providers have different requirements for entering CNAME record details. Check your provider’s documentation for the correct format to use in their system.
    
    - The domain name in the CNAME record includes the root domain twice.
        
        Correct:
        
        ```
        example-sf-a._domainkey.example.com IN CNAME example-sf-a.k4tyd2.custdkim.salesforce.com
        ```
        
        Incorrect:
        
        ```
        example-sf-a._domainkey.example.com.example.com IN CNAME example-sf-a.k4tyd2.custdkim.salesforce.com
        ```
        
        This error can occur when your DNS provider automatically appends the root domain, such as example.com, to the text that you enter.
    - The DNS records include double dots after the name or value. For example:
        
        ```
        NAME                                   TTL   CLASS  TYPE   VALUE
        -----------------------------------------------------------------------------------------------------
        example-sf-a._domainkey.example.com..  3600  IN     CNAME  example-sf-a.k4tyd2.custdkim.salesforce.com..
        example-sf-b._domainkey.example.com..  3600  IN     CNAME  example-sf-b.e6mxu6.custdkim.salesforce.com..
        ```
        
        A single trailing dot tells the DNS server that the domain name is absolute. The trailing dot prevents the provider from appending text to the domain name. Two trailing dots invalidate the CNAME record. If your DNS provider adds a trailing dot automatically, don’t enter another one.

#### See Also

- [DomainKeys Identified Mail (DKIM) Keys](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_setup_dkim_key.htm&release=264.0.0&type=5 "Use the DKIM key feature so Salesforce can sign outbound email sent on your company’s behalf. These signatures give recipients confidence that the email was handled in a way that’s consistent with your company. An active DKIM key also verifies your domain ownership so that Salesforce can send email for your users.")
- [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.")