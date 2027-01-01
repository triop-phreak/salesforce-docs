---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47cd2e8256fb899cc08ed2936944bfed7aba75c65138d398a1e2ee26debe27c4
title: Field Limits with Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_considerations_standard_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_standard_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52aa763add4957fb46c07c28d9f6df8afeac07e05bdb06eade503f239a157dc5
description: It’s good practice to use validation rules to enforce these field limits. In addition, because encrypted content is often longer than its ciphertext, encrypting a field can impose further limits on the values that you store in that field. Therefore, test your field limits in longer fields, such as Address and Subject, and on any encrypted field that contains non-ASCII values such as Chinese, Japanese, or Korean-encoded data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Field Limits with Shield Platform Encryption

It’s good practice to use validation rules to enforce these field limits. In addition, because encrypted content is often longer than its ciphertext, encrypting a field can impose further limits on the values that you store in that field. Therefore, test your field limits in longer fields, such as Address and Subject, and on any encrypted field that contains non-ASCII values such as Chinese, Japanese, or Korean-encoded data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

This table is a reference for the field limits for each field listed when Shield Platform Encryption is used.

BYTE Length

Maximum length of the field in bytes.

ASCII

Maximum number of ASCII characters the field can contain.

Non-ASCII

Maximum number of non-ASCII characters, such as Chinese, Japanese, or Korean, that this field can contain.

   
| Max Size | Bytes | ASCII | Non-ASCII |
| --- | --- | --- | --- |
| Assistant Name (Contact) | 120 | 40 | 22 |
| Address (To, CC, BCC on Email Message) (when encrypted with probabilistic or case-sensitive deterministic encryption) | 4000 | 2959 | 1333 |
| City (Account, Contact, Lead) | 120 | 40 | 22 |
| Email (Contact, Lead) | 240 | 80 | 70 |
| Fax (Account) | 120 | 40 | 22 |
| First Name (Account, Contact, Lead) | 120 | 40 | 22 |
| Last Name (Contact, Lead) | 240 | 80 | 70 |
| Middle Name (Account, Contact, Lead) | 120 | 40 | 22 |
| Name (Custom Object) | 240 | 80 | 70 |
| Name (Opportunity) | 360 | 120 | 110 |
| Phone (Account, Contact) | 120 | 40 | 22 |
| Site (Account) | 240 | 80 | 70 |
| Subject (Email Message)(when encrypted with probabilistic or case-sensitive deterministic encryption) | 3000 | 2207 | 1000 |
| Title (Contact, Lead) | 384 | 128 | 126 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This list isn’t exhaustive. For information about a field not shown here, refer to the API.

## Reported API Lengths of Encrypted Fields

To query the length of a field using Apex, you can use the [Schema.DescribeFieldResult class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_fields_describe.htm), which provides metadata information about a field. The `getByteLength()` and `getLength()` methods return the original length defined for the field before encryption, not the actual length of either the encrypted data or its plaintext.

For example, suppose you have an email address field defined with a length of 99 bytes. A user stores the value `aaa@aaa.aaa`, When encrypted, the field contains `txagearxhoxcrypabef’`. These values are both shorter than 99 bytes. Querying the length of this field with `DescribeFieldResult.getByteLength()` returns 99.

## Email Message Fields and Case-Insensitive Encryption

To encrypt Address and Subject fields on the Email Message object with case-insensitive deterministic encryption, apply the scheme before you enter data into these fields. If existing data in these fields exceeds the following limits, that data isn’t encrypted with case-insensitive deterministic encryption.

- API length: 527
- Byte length: 765
- Non-ASCII characters: 262

## Case Comment Object

The Body field on the Case Comment object has a limit of 4,000 ASCII characters (or 4,000 bytes). However, when the Body field is encrypted, the character limit is lower. How much lower depends on the kind of characters you enter.

- ASCII: 2959
- Chinese, Japanese, Korean: 1333
- Other non-ASCII: 1479