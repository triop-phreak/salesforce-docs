---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fc29672901403dc5b006a5ed89040d38f482915b5dcc9e61d51fffa0930d0d
title: Renaming Person Account Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_rename_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_rename_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63f82d064434991911fef9942e049eecb9988f3ca594e7e86e39945dd8da5cad
description: If your org uses person accounts, you can rename three standard fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Renaming Person Account Labels

If your org uses person accounts, you can rename three standard fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person accounts available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

  
| Field | Tab | Description |
| --- | --- | --- |
| Business Account | Accounts | An account that isn’t a person account because it doesn’t have a record type specific to person accounts. This label is primarily used to clarify the type of accounts you’re importing. |
| Person Account | Accounts | A person account. |
| Business Contact | Contacts | A contact that is associated with a business account. This label is primarily used to clarify the type of accounts you’re importing. |

When you rename the Person Account field label, the renamed label appears in Salesforce:

- As a prefix to differentiate person account fields such as Birthdate and Home Phone from business account fields. For example, Person Account: Birthdate is available as an account column in opportunity reports.
- In the name of the Is Person Account field and icon. For example, if you rename the Person Account field to “Consumer,” then Is Person Account becomes Is Consumer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The Person Account and Business Account field labels are independent from actual record type names.

- To customize person account record types, from the object management settings for person accounts, go to Record Types.
- To customize business account record types, from the object management settings for accounts, go to Record Types.

#### See Also

- [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&release=264.0.0&type=5 "You can change the name of almost any object, field, or tab in Salesforce. This simple adjustment lets you continue using the terminology your users already know and helps them transition to using Salesforce. However, Salesforce Help and most pages in Setup always display the original names for standard objects, fields, and tabs.")
- [Considerations for Renaming Tab and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename_considerations.htm&release=264.0.0&type=5 "Before renaming standard and custom tabs and fields, learn how those changes affect your users.")