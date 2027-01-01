---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9952c4f4a9ca2391e6d95d162554aeda6a820f080db9647bab248cbef5149b8d
title: Bring Your Own Key (BYOK)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fbeab930203d22214f2314f737cc167ed334ede8ae30b94df50b52046cae633
description: When you supply your own key material, you take direct control over encryption keys in a way that helps you address compliance and regulatory requirements. You retain all the benefits built into Salesforce Shield Platform Encryption. You can upload your own customer-supplied keys for most data stores that Shield Platform Encryption supports. Depending on the feature, BYOK supports tenant secrets, data encryption keys (DEKs), and root keys.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Bring Your Own Key (BYOK)

When you supply your own key material, you take direct control over encryption keys in a way that helps you address compliance and regulatory requirements. You retain all the benefits built into Salesforce Shield Platform Encryption. You can upload your own customer-supplied keys for most data stores that Shield Platform Encryption supports. Depending on the feature, BYOK supports tenant secrets, data encryption keys (DEKs), and root keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200507e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200507e79 ">To generate, destroy, export, import, and upload tenant secrets and
              customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200507e79 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200507e79 ">To edit, upload, and download HSM-protected certificates with the Shield
              Platform Encryption Bring Your Own Key service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200507e79 ">
              <p>Manage Encryption Keys</p>
              <p>AND</p>
              <p>Manage Certificates</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Controlling your own tenant secret, DEK, or root key entails:

- Generating a BYOK-compatible certificate for the key material type
- Using that BYOK-compatible certificate to encrypt and secure your self-generated key material. Keys must be PKCS#8 encrypted, Base64 encoded 4096 RSA key pair with appropriate headers and footers. We provide scripts to help with this step.
- Uploading your key material to Salesforce or granting the Salesforce Shield Platform Encryption key management machinery access to your key material stored outside of Salesforce

For auditing purposes, all Salesforce-generated and customer-supplied key material is visible on the Key Management page.

- **[Bring Your Own Key Overview](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok.htm&release=264.0.0&type=5)**  
    Generate and store customer-supplied key material outside of Salesforce by using your own crypto libraries, enterprise key management system, or hardware security module (HSM). You then grant the Salesforce Shield Platform Encryption access to those keys. Bring Your Own Key (BYOK) is available for most key types and data stores that Shield Platform Encryption supports.
- **[Generate a BYOK-Compatible Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&release=264.0.0&type=5)**  
    To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key.
- **[Generate a Certificate Fingerprint](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_certificate_fingerprint_script.htm&release=264.0.0&type=5)**  
    Use this script to fetch a certificate’s fingerprint.
- **[Wrap BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_secret.htm&release=264.0.0&type=5)**  
    Generate a random number as your BYOK key material. For FLE only, you also calculate an SHA256 hash of the secret and encrypt it with the public key from the BYOK-compatible certificate you generated.
- **[Upload Your BYOK Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_upload_keys.htm&release=264.0.0&type=5)**  
    After you prepare your Bring Your Own Key (BYOK) key material, upload it to Salesforce. You can upload keys for most categories of data that Shield Platform Encryption supports. Each data category uses a different type of key material: tenant secrets for deriving data encryption keys, data encryption keys (DEKs) for direct encryption, or root keys for securing other keys. You upload the key for your category of data, such as search indexes, plus a second file that secures your key material during upload.
- **[Opt Out of Key Derivation with BYOK](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_opt_out_derivation.htm&release=264.0.0&type=5)**  
    For Field-Level Encryption (FLE), Files and Attachments, and Event Bus Data, you can opt out of key derivation and upload a final data encryption key (DEK). Opting out gives you even more control of the key material used to encrypt and decrypt your data.
- **[Take Good Care of Your BYOK Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_key_care.htm&release=264.0.0&type=5)**  
    When you create and store your own key material outside of Salesforce, it’s important that you safeguard that key material. Make sure that you have a trustworthy place to archive your key material; never save a tenant secret or data encryption key on a hard drive without a backup.
- **[Troubleshooting Bring Your Own Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_faq.htm&release=264.0.0&type=5)**  
    Read these frequently asked questions to help you troubleshoot any problems that arise with Shield Platform Encryption’s Bring Your Own Key service.

#### See Also

- [Onboard BYOK](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_switch_to_byok.htm&release=264.0.0&type=5 "Switch from Salesforce-generated keys to Bring Your Own Key (BYOK) for Shield Platform Encryption.")
- [Key Management and Rotation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_setup.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you control and rotate the key material used to encrypt your data. You can use Salesforce to generate a tenant secret for you, which is then combined with a primary secret for each release to derive a data encryption key. This derived data encryption key is then used in encryption and decryption functions. You can also use the Bring Your Own Key (BYOK) service to upload your own key material. Or you can store your key material outside of Salesforce. Use the External Key Management Service or the Cache-Only Key Service to fetch your key material on demand.")