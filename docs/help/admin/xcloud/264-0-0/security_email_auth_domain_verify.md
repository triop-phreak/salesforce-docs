---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba91bc7100d332099a003b1a7fc4c18d5717f61ac070353abbc932f802c1e15
title: Verify an Authorized Email Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_auth_domain_verify.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb75a0646a435c774b658ac0af1077bd55f6002ccbd25c30bd97c616209d9aa9
description: To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.
products:
  - Security
release: "264"
---
# Verify an Authorized Email Domain

To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22428e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22428e62 ">To verify authorized email domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22428e62 ">Email Administration</td>

          </tr>
        </tbody>
      </table>

## Publish the Verification Code for an Authorized Email Domain in DNS

To verify email-sending domain ownership with an authorized email domain, get the domain-specific verification code in Salesforce. Then add a TXT (text) record in DNS that includes the verification code.

1. In Salesforce, add the authorized email domain.
    
    If an authorized email domain already exists for your domain, skip this step.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Authorized Email Domains**.
        
        If you see two options for “Authorized Email Domains,” select the one directly under Email, not the one under Unified Messaging.
    2. To add an authorized email domain, click **Add**.
    3. Enter the domain name. For example, example.com, and then save your changes.
        
        Salesforce generates a verification code for the authorized email domain, for example: `00D000000000P08=1TB00000000000B`.
2. To get information about the TXT record to create in DNS, edit the authorized email domain. On the Authorized Email Domains page in Setup, click **Edit** next to the authorized email domain.
    
    ![The Edit Authorized Email Domains page with the introductory text and verification code circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/aed_verification_code.png)
    
    At the top of the page, review the instructions for creating the DNS TXT record (1). Those instructions include the three valid DNS TXT record name formats for this authorized email domain. Get the verification code from the introductory text or the Verification Code field (2).
3. Add a TXT record in DNS for your domain. Enter the verification code as the record's value.
    
    The TXT record name uses one of these formats. Find the specific name formats for your domain at the top of the Edit Authorized Email Domain page. Only one TXT record is required.
    
    - Your domain name, such as `example.com`
    - Your domain name with the `_sfdv.` prefix, such as `_sfdv.example.com`
    - Your domain name with the `orgId._sfdv.` prefix, where orgId is your org's 18-character ID, such as `00D000000000P08EAE._sfdv.example.com`
    
    If you own the domain, work with your IT team or DNS provider to add the required TXT record in DNS.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip If a TXT record already exists for a domain name, create another TXT record for that name. Or append the verification code to the existing value list, separated by a semicolon (`;`).
    
    If you don't own the domain, work with the domain owner to add the required TXT record in DNS. For example, to enable users to send email from Salesforce with a partner's email domain, work with the partner. Provide the domain owner with the verification code from Setup and your 18-character org ID. Then ask them to add the TXT record in DNS for that domain.
4. Wait for the DNS changes to propagate before you verify domain ownership in Salesforce.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note DNS changes can take up to 72 hours to propagate.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Here are examples of raw DNS TXT records for each of the three valid formats. In these examples, Salesforce assigned the verification code `00D000000000P08=1TB00000000000B` to an authorized email domain for `example.com`. If you copy these examples, use the domain name and verification code from your domain record in Setup, not the example code.

The trailing dot in these record names indicates an absolute domain name. Check your DNS provider's documentation to determine whether to enter the trailing dot or whether the provider adds it automatically.

Option 1: Your domain name.

```
NAME                 TTL   CLASS   TYPE    VALUE
-----------------------------------------------------------------
example.com.         600   IN      TXT     "00D000000000P08=1TB00000000000B"
```

Here's the same TXT record with multiple values separated by a semicolon.

```
NAME                 TTL   CLASS   TYPE    VALUE
--------------------------------------------------------------------
example.com.         600   IN      TXT     "00D000000000X09=1TB00000000000C;00D000000000P08=1TB00000000000B"
        
```

Option 2: Your domain name with the `_sfdv.` prefix. The prefix helps identify the TXT record as a Salesforce domain-verification record.

```
NAME                 TTL   CLASS   TYPE    VALUE
-----------------------------------------------------------------------
_sfdv.example.com.   600   IN      TXT     "00D000000000P08=1TB00000000000B"
```

Option 3: Your domain name with the `orgId._sfdv.` prefix, where orgId is your org's 18-character ID. Use this format if you manage multiple orgs that use the same email-sending domain and you want unique names in DNS.

```
NAME                                   TTL   CLASS   TYPE    VALUE
----------------------------------------------------------------------------------------
00D000000000P08EAE._sfdv.example.com.  600   IN      TXT     "00D000000000P08=1TB00000000000B"
        
```

### Verify the Authorized Email Domain in Salesforce

After you update DNS to include the required verification code, update the authorized email domain in Salesforce.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to search for and select **Authorized Email Domains**.
    
    If you see two options for "Authorized Email Domains," select the one under Email, not the one under Unified Messaging.
2. Next to your domain record, click **Edit**.
3. On the record page, select **Verify domain ownership** and save your changes.
    
    If domain verification succeeds, **Verify domain ownership** remains enabled. If verification fails, check for common DNS issues.

After you verify the authorized email domain, configure other settings, such as the requirements for email address verification. See [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.").

## Troubleshoot DNS Issues That Prevent Authorized Email Domain Verification

If verification fails for an authorized email domain 72 hours after you update DNS, check the DNS records for your domain for common errors. Work with your DNS provider to update any incorrect records. Then wait for the changes to propagate, and verify domain ownership in Salesforce again.

Use a command-line tool, such as `nslookup` or `dig`, or an online DNS lookup tool. Look up TXT records for the name that you used when you published the verification code.

These common errors can prevent verification of an authorized email domain.

- The TXT record name or verification code contains a typo.
- The TXT record value uses the incorrect case. For example, 00D000000000P08=1tb00000000000b instead of 00D000000000P08=1TB00000000000B.
- The domain portion of the TXT record name doesn't match the authorized email domain in Setup.
    
    For example, if the authorized email domain is for the `sales.example.com` domain:
    
    Correct:
    
    ```
    NAME          TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------
    sales.example.com.  600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```
    
    Incorrect:
    
    ```
    NAME          TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------
    example.com.  600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```

These DNS TXT record-name formatting errors also prevent verification of an authorized email domain. These issues can occur because DNS providers have different requirements for entering TXT record details. Check your provider's documentation for the correct format to use in their system.

- The record name includes the root domain twice.
    
    Correct:
    
    ```
    NAME                TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------------
    _sfdv.example.com.  600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```
    
    Incorrect:
    
    ```
    NAME                             TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------------
    _sfdv.example.com.example.com.   600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```
    
    This error can occur when your DNS provider automatically appends the root domain to the text that you enter.
- The DNS records include double dots after the name.
    
    A single trailing dot tells the DNS server that the domain name is absolute. The trailing dot prevents the provider from appending text to the domain name. Two trailing dots invalidate the TXT record. If your DNS provider adds a trailing dot automatically, don't enter another one.
    
    Correct:
    
    ```
    NAME          TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------
    example.com.  600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```
    
    Incorrect:
    
    ```
    NAME           TTL  CLASS  TYPE  VALUE
    -----------------------------------------------------------------
    example.com..  600  IN     TXT   "00D000000000P08=1TB00000000000B"
    ```

#### See Also

- [Authorized Email Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domains.htm&release=264.0.0&type=5 "Both DomainKey Identify Mail (DKIM) keys and authorized email domains verify ownership of your email-sending domains. Salesforce recommends DKIM because it also improves email delivery. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification.")
- [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.")