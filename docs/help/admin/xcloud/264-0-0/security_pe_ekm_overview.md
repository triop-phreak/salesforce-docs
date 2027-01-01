---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b35f274e410371d372444611587670060f03e4f344dffb27d48d517e3df47aa
title: External Key Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e536183fa85ca52d50f30186f8d28c939b1aa0f8fc2ccf9ab022ef52dc56e9ae
description: Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# External Key Management

Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43866e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43866e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43866e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

With EKM, you get the benefits built into Salesforce Shield Platform Encryption plus the extra assurance that comes from managing keys with your preferred key management service. Unlike Salesforce’s Cache-Only Key Service, EKM integrates natively with external key management services for a quicker, more streamlined user experience. It’s compatible with most categories of data that Shield Platform Encryption supports, such as field-level encryption, Archive, Data 360, and search indexes. EKM isn’t compatible with Backup & Recover Next.

For Shield Platform Encryption features that use their own tenant secret, such as fields or files and attachments, EKM manages your tenant secret. EKM stores your tenant secret in the key cache and uses your key for immediate encrypt and decrypt operations.

For Shield Platform Encryption features that use a root key, such as Platform Encryption for Data 360 and search index encryption), EKM manages your root key.

Salesforce doesn’t retain or persist your cached EKM keys in any system of record or backups. You can revoke key material at any time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Salesforce EKM currently supports [AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html) key material only. Refer to the AWS KMS documentation for information about creating, accessing, and [managing keys](https://docs.aws.amazon.com/kms/latest/developerguide/getting-started.html) in AWS.

- **[How Salesforce Shield EKM Works](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_how_ekm_works.htm&release=264.0.0&type=5)**  
    With External Key Management (EKM), customers designate and use an external key management service (KMS) to manage data encryption keys (DEKs) in Salesforce. These DEKs encrypt and decrypt data. When not in use, Salesforce stores DEKs in a wrapped (encrypted) state within Shield Platform Encryption's key cache. For any encrypt or decrypt operation, Shield Platform Encryption sends the wrapped DEK to the customer's external key service, which then unwraps it and securely returns it.
- **[EKM Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_prerequisites.htm&release=264.0.0&type=5)**  
    To use EKM, you must create a data encryption key (DEK) of sufficient strength in a supported external key management service. You should also check that an external application can communicate with the key service to securely retrieve the DEK.
- **[Key Coordination Policy Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_set_up_key_coord_policy.htm&release=264.0.0&type=5)**  
    Track the status of both the external KMS key and the Salesforce EKM key that depends on it.
- **[Connect Salesforce to AWS KMS and Create a Data Encryption Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_create_a_dek.htm&release=264.0.0&type=5)**  
    When you configure your connection between Salesforce and AWS, you provide information about the AWS KMS key that you want Salesforce to use (key identifier, region, and description). You then generate a JSON structure and add that structure to your key policy in the AWS console for your key.
- **[Key Maintenance and Auditing for EKM](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_key_maintenance_and_auditing_for_ekm.htm&release=264.0.0&type=5)**  
    Common key operations include auditing, deactivating, reactivating, rotating, and checking the connection to your external keys. These operations affect the keys identified in your Salesforce setup. The original keys in the external KMS are managed by a separate external process.
- **[EKM in a Sandbox Org](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_use_ekm_in_the_sandbox.htm&release=264.0.0&type=5)**  
    A sandbox org that’s copied, refreshed, or cloned from a source org that uses EKM keys is granted minimum access to the source org’s keys, so that it can decrypt any encrypted data it inherited from the source org. A sandbox org can’t manage its source org's keys in any way, because sandboxes have limited access to those keys. Rotate the keys in a sandbox org as soon as you create it.

#### See Also

- [Onboard External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_ts_to_ekm.htm&release=264.0.0&type=5 "With External Key Management (EKM), you encrypt data in Salesforce with key material housed in an external key management service (KMS). If you currently use a Salesforce-generated root key or DEK, you can switch to EKM for supported data stores and categories. Shield EKM supports field-level encryption and encryption for data in Data 360, the event bus, and search indexes.")