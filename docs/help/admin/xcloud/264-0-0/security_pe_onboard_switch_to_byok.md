---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b6110b42e939d344d0f5bfe0c50b9ad2e4710fb58012606cc669f3e189fda47
title: Onboard BYOK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_switch_to_byok.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_switch_to_byok.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fcda90c1914f0a6c7d1764a929bbf219f45eecb1120b15139ee8be2379138eb
description: Switch from Salesforce-generated keys to Bring Your Own Key (BYOK) for Shield Platform Encryption.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard BYOK

Switch from Salesforce-generated keys to Bring Your Own Key (BYOK) for Shield Platform Encryption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you are using a key server supported by External Key Management (EKM), it may be easier for you to use EKM instead. Read [Onboard External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_ts_to_ekm.htm&release=264.0.0&type=5 "With External Key Management (EKM), you encrypt data in Salesforce with key material housed in an external key management service (KMS). If you currently use a Salesforce-generated root key or DEK, you can switch to EKM for supported data stores and categories. Shield EKM supports field-level encryption and encryption for data in Data 360, the event bus, and search indexes.") for details.

Implementing Salesforce BYOK involves

- You generate your own key material (either a tenant secret or a data encryption key) outside of Salesforce.
- You use Salesforce to generate a BYOK-compatible RSA certificate (a public/private key pair).
- You "wrap" or encrypt your self-generated key material using the public key from the Salesforce-generated certificate. This secures the tenant secret for transfer.
- You securely upload this wrapped key material to your Salesforce org.
- Salesforce's Key Management Service (KMS) stores your wrapped key material.

This process ensures that Salesforce never directly accesses your plaintext key material, and you maintain control over its generation and lifecycle. Salesforce handles the secure application of the derived DEK for data encryption and decryption.

## Prepare to use BYOK

Setting up BYOK requires creating a random secret, and wrapping it with a new certificate. To prepare for BYOK we recommend these steps.

- Read [Why Bring Your Own Key?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_why.htm&release=264.0.0&type=5 "Shield Platform Encryption’s Bring Your Own Key (BYOK) feature gives you an extra layer of protection against unauthorized access to critical data. It can also help you meet the regulatory requirements that come with handling financial, health, or personal data. After you set up your key material, use Shield Platform Encryption as you always do to encrypt data at rest in your Salesforce org."), and the section [Bring Your Own Key Overview](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok.htm&release=264.0.0&type=5 "Generate and store customer-supplied key material outside of Salesforce by using your own crypto libraries, enterprise key management system, or hardware security module (HSM). You then grant the Salesforce Shield Platform Encryption access to those keys. Bring Your Own Key (BYOK) is available for most key types and data stores that Shield Platform Encryption supports.").
- Read [Work with Salesforce Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_key_admin_creating.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you can generate unique tenant secrets, root keys, and DEKs. You can also generate key material using your own external resources. In either case, you manage your own key material: you can rotate it, archive it, and designate other users to share responsibility for it.") to learn about key rotation.
- Pay special attention about backing up your key material. Salesforce can't assist you if you have destroyed your key and have no backups.

Also, we have provided [helper scripts](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script.htm&release=264.0.0&type=5 "We provide a helper script that may be handy for preparing your tenant secret for upload. The script generates a random number as your tenant secret, calculates an SHA256 hash of the secret, and uses the public key from the certificate to encrypt the secret. This script is for creating a BYOK tenant secret only FLE, Files and Attachments, and Event Data.") (available for MacOs and Linux) that assist you in creating your wrapped key material. The documentation includes full information on how to use them.

## Rotating To and From a BYOK

You can rotate to a BYOK, and rotate back to a Salesforce tenant secret or to EKM (if the feature supports EKM). To the Shield Platform Encryption process, it's just another secret. The topic [Work with Salesforce Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_key_admin_creating.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you can generate unique tenant secrets, root keys, and DEKs. You can also generate key material using your own external resources. In either case, you manage your own key material: you can rotate it, archive it, and designate other users to share responsibility for it.") describes key rotation concepts, considerations, and limitations.

#### See Also

- [Bring Your Own Key (BYOK)](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_setup.htm&release=264.0.0&type=5 "When you supply your own key material, you take direct control over encryption keys in a way that helps you address compliance and regulatory requirements. You retain all the benefits built into Salesforce Shield Platform Encryption. You can upload your own customer-supplied keys for most data stores that Shield Platform Encryption supports. Depending on the feature, BYOK supports tenant secrets, data encryption keys (DEKs), and root keys.")