---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 936e3cf7a81ac4eff16d45b2d7f8b81711213c00aa030b4a23da0d2ea2aa3852
title: Why Using Person Accounts with Vlocity Is Discouraged
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_why_using_person_accounts_with_vlocity_is_discouraged_28502.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_why_using_person_accounts_with_vlocity_is_discouraged_28502.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 790a7320f0c757d914d9e5cf43b85f58267c4ca4ada1616655f892be7f41e409
description: Vlocity discourages the use of PersonAccount objects for tracking customer relationships. In Salesforce, Contacts cannot be directly associated with a PersonAccount. In addition, Contacts without a direct Account are considered Private Contacts and are only visible to the user that created them.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Why Using Person Accounts with Vlocity Is Discouraged

Vlocity discourages the use of PersonAccount objects for tracking customer relationships. In Salesforce, Contacts cannot be directly associated with a PersonAccount. In addition, Contacts without a direct Account are considered Private Contacts and are only visible to the user that created them. 

For the individual and family plan market, Vlocity best practice is to use the Salesforce core objects Account and Contact and their linked relationship AccountContactRelation for storing customer data. The Account object records the customer relationship and the Contact object records the subscriber and their dependents. Vlocity provides the PersonContactId\_\_c field on the Account object, which identifies the subscriber Contact among the other Contacts.

Using regular Account and Contact objects allows a Contact to participate in more than one customer relationship. For example, a subscriber can be a dependent of a different subscriber, directly associated with the Account that establishes their own customer relationship and indirectly associated with other Accounts through the AccountContactRelation object.

For more information, see [Considerations for Using Person Accounts](https://help.salesforce.com/s/articleView?id=sf.account_person_behavior.htm&language=en_US) in the Salesforce help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Vlocity does not certify the use of Person Accounts with its Communications, Media and Energy product, because it uses account hierarchies, which Salesforce does not support with Person Accounts.