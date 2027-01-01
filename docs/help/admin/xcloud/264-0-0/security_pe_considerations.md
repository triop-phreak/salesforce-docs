---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06e5dd793d84bef7dc2959da3dd2d80f1196362237c029bfe3c9cc2da9fdffb2
title: Tradeoffs and Limitations of Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b433c82561c6a384934a02824786582aa89a0267fdd4ea722812b320f9a3fbe
description: A security solution as powerful as Shield Platform Encryption doesn’t come without some tradeoffs. When your data is encrypted, it’s possible that some of your users experience limited functionality, and sometimes certain features aren’t available to them at all. As you design your encryption strategy, consider the impact on your users and your overall business solution.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Tradeoffs and Limitations of Shield Platform Encryption

A security solution as powerful as Shield Platform Encryption doesn’t come without some tradeoffs. When your data is encrypted, it’s possible that some of your users experience limited functionality, and sometimes certain features aren’t available to them at all. As you design your encryption strategy, consider the impact on your users and your overall business solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

- **[General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5)**  
    These considerations apply to all data that you encrypt by using Shield Platform Encryption.
- **[Shield Platform Encryption and the Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_lightning.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption works the same way in the Lightning Experience as it does in Salesforce Classic, with a few minor exceptions.
- **[Field Limits with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_standard_fields.htm&release=264.0.0&type=5)**  
    It’s good practice to use validation rules to enforce these field limits. In addition, because encrypted content is often longer than its ciphertext, encrypting a field can impose further limits on the values that you store in that field. Therefore, test your field limits in longer fields, such as Address and Subject, and on any encrypted field that contains non-ASCII values such as Chinese, Japanese, or Korean-encoded data.
- **[Salesforce Apps That Don’t Support Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_apps.htm&release=264.0.0&type=5)**  
    Many Salesforce features work as expected when you work with data that’s encrypted with Shield Platform Encryption. Others don’t. When you apply field-level encryption (FLE) and Database Encryption in the same org, standard Shield Platform Encryption limitations apply.

#### See Also

- [Strengthen Your Data’s Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5 "Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.")