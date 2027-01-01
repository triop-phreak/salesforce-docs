---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d289f198228afc822016a0f6a37fa9645e4578ba881a0439cabf01674a115c77
title: Copy Authorized Email Domains into a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_auth_domain_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b96fcf828922d6f03fda20320fb9d18fed23a9f0e3253ce2c8ff899057cbe99
description: Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with "Allow copy to sandbox" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.
products:
  - Security
release: "264"
---
# Copy Authorized Email Domains into a Sandbox

Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with "Allow copy to sandbox" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d101918e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101918e62 ">To modify authorized email domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101918e62 ">Email Administration</td>

          </tr>
        </tbody>
      </table>

## Specify Authorized Email Domains to Copy into Sandboxes

In production, configure the authorized email domains that you want to import into sandboxes.

1. In production, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Authorized Email Domains**.
2. For each authorized email domain that you want to import into sandboxes, enable a setting.
    1. For a verified entry in the list, click **Edit**.
    2. Select **Allow copy to sandbox**, and then save your changes.
        
        ![The Allow copy to sandbox checkbox.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/email_auth_domain_allow_copy.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
        
        Note You can select "Allow copy to sandbox" for unverified domains. However, you can only import an authorized email domain into a sandbox when the domain is verified.

## Import Authorized Email Domains into a Sandbox

In your sandbox org, import verified authorized email domains. Only domains with "Allow copy to sandbox" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.

1. In a sandbox, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Authorized Email Domains**.
2. Click **Import from Production**.
    
    All authorized email domains in production that meet these conditions are imported into your sandbox.
    
    - The domain is verified
    - “Allow copy to sandbox” is enabled
    - The authorized email domain doesn’t exist in the sandbox at the time of import
    
    ![Imported authorized email domains.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/email_auth_domain_import.png)
    
    A message confirms each imported authorized email domain. (1) Imported domains show **Yes (Copied)** in the Ownership Verified column. (2)
    
    Authorized email domains that already exist in your sandbox aren’t imported again. To import an updated version of an authorized email domain from production, delete the domain in the sandbox and then click **Import from Production** again.

Each imported authorized email domain is an independent copy. Changes to the authorized email domain in one org have no effect on the other org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Changes to an imported authorized email domain in a sandbox can require DNS verification.

You can’t update the “Require Address Verification to Send Email” setting on an imported authorized email domain

- To update the requirement for email verification in the sandbox only, delete the imported domain. Then re-add and verify the authorized email domain in the sandbox.
- To apply a production address-verification setting to this sandbox, update the authorized email domain in production. Then delete the imported domain in the sandbox and import it again

#### See Also

- [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.")