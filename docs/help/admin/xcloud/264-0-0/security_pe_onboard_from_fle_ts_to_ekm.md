---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71892a1ac761f2057afdba6c3dc0a5dd0412e905ac84a4a7fa4f44246eb53e93
title: Onboard External Key Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_from_fle_ts_to_ekm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_ts_to_ekm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5787af7ccc1911be5cb42265e8c74e2662cd8e0112d20cfcdd6d026662e5ea9
description: With External Key Management (EKM), you encrypt data in Salesforce with key material housed in an external key management service (KMS). If you currently use a Salesforce-generated root key or DEK, you can switch to EKM for supported data stores and categories. Shield EKM supports field-level encryption and encryption for data in Data 360, the event bus, and search indexes.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard External Key Management

With External Key Management (EKM), you encrypt data in Salesforce with key material housed in an external key management service (KMS). If you currently use a Salesforce-generated root key or DEK, you can switch to EKM for supported data stores and categories. Shield EKM supports field-level encryption and encryption for data in Data 360, the event bus, and search indexes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Prepare to Use EKM

External Key Management behaves differently than other Shield Platform Encryption solutions. Take these steps before you get started.

- Read [Work with Salesforce Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_key_admin_creating.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you can generate unique tenant secrets, root keys, and DEKs. You can also generate key material using your own external resources. In either case, you manage your own key material: you can rotate it, archive it, and designate other users to share responsibility for it.") to learn about key rotation.
- Read the section [External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5 "Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.").
- Pay special attention to the section [EKM Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_prerequisites.htm&release=264.0.0&type=5 "To use EKM, you must create a data encryption key (DEK) of sufficient strength in a supported external key management service. You should also check that an external application can communicate with the key service to securely retrieve the DEK."). EKM only supports keys created and stored in AWS KMS.

## Rotating to and from EKM Keys

You can rotate to EKM keys, and rotate back to a Salesforce tenant secret (or Bring Your Own Key, if the feature supports it). To Shield Platform Encryption, it's just another secret. Read [Work with Salesforce Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_key_admin_creating.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you can generate unique tenant secrets, root keys, and DEKs. You can also generate key material using your own external resources. In either case, you manage your own key material: you can rotate it, archive it, and designate other users to share responsibility for it.") for more information about key rotation concepts, considerations, and limitations.

- **[Shield External Key Management Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_considerations.htm&release=264.0.0&type=5)**  
    Your Salesforce implementation depends on your external keys to encrypt and decrypt your data. If the key status changes, your users can permanently lose access to encrypted data. Take these considerations into account when managing your external keys.

#### See Also

- [External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5 "Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.")