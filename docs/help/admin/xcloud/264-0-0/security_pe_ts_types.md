---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16583557de37dce5a6144df4dd905fd9e79005a50803931bc66ecdad22549874
title: Shield Platform Encryption Key Material Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ts_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ts_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3947e7b1b277f8503b107b4b6906bf948fec89152c8ccb0a76b036987f64a93e
description: Encrypt data with either tenant secrets, a key pair composed of a root key and a data encryption key (DEK), or a DEK that you upload. Each type of key material targets specific data stores within Salesforce. You can apply different key-rotation cycles or key-destruction policies to different keys based on the kinds of data that they encrypt.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Shield Platform Encryption Key Material Types

Encrypt data with either tenant secrets, a key pair composed of a root key and a data encryption key (DEK), or a DEK that you upload. Each type of key material targets specific data stores within Salesforce. You can apply different key-rotation cycles or key-destruction policies to different keys based on the kinds of data that they encrypt.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

## Types of Tenant Secrets

Salesforce categorizes tenant secrets based on the kind of data that they encrypt.

Fields and Files (Probabilistic)

Encrypts data using the probabilistic encryption scheme, including data in fields, attachments, and files other than search index files

Field (Deterministic)

Encrypts field data using the deterministic encryption scheme

Search Index

Encrypts fields and other data governed by your encryption policy stored in search indexes. Available in non-Hyperforce orgs, and in those Hyperforce orgs that don’t yet use the updated search index framework.

Database Encryption

Encrypts all data in the transactional database.

Analytics

Encrypts CRM Analytics data.

Event Bus

Encrypts event messages stored temporarily in the event bus. For change data capture events, this secret encrypts data changes and the corresponding event that contains them. For platform events, this secret encrypts the event message including event field data.

You can have up to 50 active and archived tenant secrets of each type. Database Encryption tenant secrets don’t count toward this limit. For example, you can have 1 active and 49 archived Fields and Files (Probabilistic) tenant secrets and the same number of Analytics tenant secrets. This limit includes Salesforce-generated and key material that you supply.

If you run into this limit, destroy an existing key before reactivating, rearchiving, or creating a callout to another one. Before destroying a key, synchronize the data that it encrypts with an active key.

## Root Keys and Data Encryption Keys

You can encrypt some data with a root key and data encryption key (DEK) pair.

Archive Root Key

Wraps the DEK used to encrypt data stored in specialized archive types via the Archive app.

AWS Root Key

A root key stored in AWS Key Management Service (KMS) and referenced by Salesforce, it controls the DEK used to encrypt Salesforce data. Use AWS root keys after you turn on External Key Management and configure a connection to AWS KMS.

Backup & Recover Root Key

Wraps the DEK used to encrypt data backups made by Salesforce Backup & Recover Next.

Data 360 Root Key

Wraps the DEK used to encrypt data within Data 360.

Data Encryption Key (DEK)

The key material used to encrypt data. Salesforce derives DEKs by combining a primary key and tenant secrets or creates them using a root key. You can also opt out of key derivation and upload a DEK through the Bring Your Own Key service.

Salesforce Root Key

Controls the DEK used to encrypt data.

Search Index DEK

Controlled by a root key, it encrypts all search indexes. Available in Hyperforce orgs that use the updated search index framework.

#### See Also

- [Rotate Your Encryption Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&release=264.0.0&type=5 "You control the lifecycle of your data encryption keys by controlling the lifecycle of your key material. Salesforce recommends that you regularly generate or upload new Shield Platform Encryption key material. When you rotate key material, you replace it with either Salesforce-generated key material or key material that you supply.")
- [API Guide: TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_tenantsecret.htm)