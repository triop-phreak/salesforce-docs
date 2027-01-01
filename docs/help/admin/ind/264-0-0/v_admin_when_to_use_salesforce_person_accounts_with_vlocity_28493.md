---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ffef268dd02ba5a95cabf8d2f412eec1d381f5a315d4868bd201539f9744a5b
title: When to Use Salesforce Person Accounts with Vlocity Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_when_to_use_salesforce_person_accounts_with_vlocity_28493.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_when_to_use_salesforce_person_accounts_with_vlocity_28493.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65ce4fe799d34e192ee85f1ad4be9649bdd236d215c722f64379aa887c8748ac
description: To support business-to-individual consumer processes, Salesforce provides Person Accounts, which combines aspects of Account and Contact records into a single object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# When to Use Salesforce Person Accounts with Vlocity Products

To support business-to-individual consumer processes, Salesforce provides _Person Accounts_, which combines aspects of Account and Contact records into a single object.

Salesforce doesn't recommend the use of Person Accounts. However, Salesforce does support their use for its Insurance and Government products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Vlocity does not certify the use of Person Accounts with its Communications, Media and Energy product, because it uses account hierarchies, which Salesforce does not support with Person Accounts.

To enable Person Accounts, see [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sf.account_person_enable.htm&language=en_US).

- **[Why Using Person Accounts with Vlocity Is Discouraged](https://help.salesforce.com/s/articleView?id=ind.v_admin_why_using_person_accounts_with_vlocity_is_discouraged_28502.htm&release=264.0.0&type=5)**  
    Vlocity discourages the use of PersonAccount objects for tracking customer relationships. In Salesforce, Contacts cannot be directly associated with a PersonAccount. In addition, Contacts without a direct Account are considered Private Contacts and are only visible to the user that created them.
- **[Create a New Person Account Page Layout](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_new_person_account_page_layout_28511.htm&release=264.0.0&type=5)**  
    You can create a page layout for Person Accounts.
- **[Create a Person Account List View on the Accounts Tab](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_person_account_list_view_on_the_accounts_tab_28537.htm&release=264.0.0&type=5)**  
    You can create a Person Account list view on the Accounts tab.