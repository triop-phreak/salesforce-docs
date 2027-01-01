---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c206dbd8eefafd35c2da34c8b89b3a3d007e6d419c6d3e6e60c5a99c69a2bbda
title: Merchant Account Record Access and Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_record_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_record_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c79e9ecd54d11b4dc94beea5d68013cf2d7c90f2ffd48ce87394cd2bab5bbe9
description: Maintain strong data access controls by allowing merchant account access to only relevant users. Different merchant accounts can help organize your business by different regions and currencies. Dividing merchant account ownership limits access, which improves security. Ensuring the right people in each geography have necessary account access helps with issues such as regulatory compliance. To distribute responsibilities, merchant account owners can configure sharing on a per-record basis so payment processing runs smoothly.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Merchant Account Record Access and Sharing

Maintain strong data access controls by allowing merchant account access to only relevant users. Different merchant accounts can help organize your business by different regions and currencies. Dividing merchant account ownership limits access, which improves security. Ensuring the right people in each geography have necessary account access helps with issues such as regulatory compliance. To distribute responsibilities, merchant account owners can configure sharing on a per-record basis so payment processing runs smoothly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When you set up merchant accounts, the owner of the account automatically gets access to the account’s payment intent records. The owner can share access with other users, who can manage transactions if needed. For example, Sid owns three merchant accounts for the UK, and his two-month leave begins soon. Sid shares the merchant accounts he owns with Ashley. Now, all the payment intent records for those three merchant accounts are automatically shared with Ashley, who can manage them in Sid’s absence. If needed, Ashley can share the records with another colleague.

There are two ways to apply sharing—manually or with sharing rules. Manual sharing gives specific users access to certain types of records, and it’s configured at the individual merchant account object record. Sharing rules extend sharing access to users in public groups, roles, or territories, and they give particular users greater access by making automatic exceptions to your org-wide sharing settings. Sharing rules are configured from Setup in **Sharing Settings**.

#### See Also

- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)
- [Manual Sharing](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)