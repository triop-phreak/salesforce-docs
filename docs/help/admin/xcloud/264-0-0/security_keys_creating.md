---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e78d6532549caf69c6a6e7a382b1ed5025a835d729fe4e9a47ead8dca35353
title: Generate a Self-Signed Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2ae4453e9d1e6cf1bcdfcbec824f5c52798ac8f2a6b785ffd64885502ebe25c
description: Generate a certificate signed by Salesforce to show that communications purporting to come from your organization are really coming from there.
products:
  - Security
release: "264"
---
# Generate a Self-Signed Certificate

Generate a certificate signed by Salesforce to show that communications purporting to come from your organization are really coming from there.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93597e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93597e58 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93597e58 ">Manage Certificates</td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate and Key Management**.
2. Select **Create Self-Signed Certificate**.
3. Enter a descriptive label for the Salesforce certificate.
    
    This name is used primarily by administrators when viewing certificates.
4. Enter a unique name. You can use the name that’s automatically populated based on the certificate label that you enter.
    
    This name can contain only underscores and alphanumeric characters, and it must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Use the unique name when referring to the certificate using Lightning Platform APIs or Apex.
5. Select a key size for your generated certificate and keys. Note that after you save a Salesforce certificate, you can’t change its type or key size.
    
    Certificates with 2048-bit and 3072-bit keys last one year and are faster than certificates with 4096-bit keys. Certificates with 4096-bit keys last two years and are recommended for Shield Platform Encryption.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note Self-signed certificates are not subject to the new CA/Browser Forum recommendations for signed certificates.
6. Save your work.
    
    Downloaded self-signed certificates have .crt extensions.
    
    After you successfully save a Salesforce certificate, the certificate and corresponding keys are automatically generated.

You can have a maximum of 50 certificates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Some business processes require more certificates than others. If you require more than 50 certificates, contact Salesforce Customer Support.

#### See Also

- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&release=264.0.0&type=5 "Salesforce certificates and key pairs are used for signatures that verify a request is coming from your org. They’re used for authenticated SSL communications with an external website, or when using your Salesforce org as an Identity Provider. You only need to generate a Salesforce certificate and key pair if you're working with an external website that wants verification that a request is coming from a Salesforce organization.")
- [Generate a Certificate Signed by a Certificate Authority](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_signed_cert.htm&release=264.0.0&type=5 "A certificate authority-signed (CA-signed) certificate can be a more authoritative way to prove that your org’s data communications are genuine. You can generate this type of certificate and upload it to Salesforce.")