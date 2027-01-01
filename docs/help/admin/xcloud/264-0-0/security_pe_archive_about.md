---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ee4691bace9a3e11c962e1cd33bb547c993d0bd4c2cbb1f1fd00e20b3d996a9
title: Learn About Encrypting Archived Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_archive_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68472844101db89d35130ba55ca1d15445622856c35ce61eea04094b757e9158
description: Data in production is encrypted by a variety of keys, some of which you control via Shield Platform Encryption. When you move data out of production and into an archive, Salesforce encrypts it with a data encryption key (DEK) that you can pair with a root key via Shield Platform Encryption. You control your root key, which means you maintain control of all keys that encrypt data while it’s in the archive.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Archived Data

Data in production is encrypted by a variety of keys, some of which you control via Shield Platform Encryption. When you move data out of production and into an archive, Salesforce encrypts it with a data encryption key (DEK) that you can pair with a root key via Shield Platform Encryption. You control your root key, which means you maintain control of all keys that encrypt data while it’s in the archive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption and the Archive add-on license in Hyperforce.</td></tr></tbody></table>

Encryption for Archive uses a two-tier key architecture. You control your Archive root key with Platform Encryption, which Salesforce uses in turn to protect the data encryption keys (DEKs) that encrypt and decrypt data in your archive. When you turn on encryption for Archive in Setup or via the API, Salesforce generates an initial root key for you. It’s applied to all of your archived data.

After that first root key is created, you can opt to use Bring Your Own Key (BYOK) or the Shield External Key Management (EKM) to generate root keys outside Salesforce. To bring your own key, generate a root key and then upload it. When you have data residency or other requirements that dictate that keys be stored outside of Salesforce, generate and store your root key in an AWS KMS key store. Then connect your root key to Salesforce via Shield EKM.

Regardless of how you generate or store root keys, review and audit all of your root keys on the Key Management page in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Archive root keys encrypt archived types in the native Archive app. Root keys don’t encrypt data archives made with the Own from Salesforce Archive managed package or legacy Salesforce Archive.