---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f635407c10550db346d127cf6d7ccae5ed7ee044918a5ca79407d8a7da7e5a0
title: Person Account Record Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/sforce-api-guidelines-personaccounts.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-guidelines-personaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3d472c5c8a067f515325f792fc381fcf906857c2cdf37610a2520a06829ac87
products:
  - Salesforce Platform
---

# Person Account Record Types

The person account record types enable specialized business-to-consumer (B2C) functionality for users who sell to or do business with individuals. For example, a doctor, hairdresser, or real estate agent whose clients are individuals.

Beginning with API version 8.0, a new family of record types on [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) objects is available: “person account” record types. For more information about person accounts, see [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5) and [Considerations for Using Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_behavior.htm&type=5) in Salesforce Help.

Record types are person account record types if the [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) field [`IsPersonAccount`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm#i1438064) is set to `true`. Salesforce provides one default person account record type, PersonAccount, but an administrator can create additional person account record types. Conversely, record types with the [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) field [`IsPersonAccount`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm#i1438064) set to `false` are “business account” record types, which are traditional business-to-business (B2B) Salesforce accounts.

When a person account is created (or an existing business account is changed to a person account), a corresponding contact record is also created. This contact record is referred to as a “person contact.” The person contact enables the person account to function simultaneously as both an account and a contact. This record is the only contact record that can be associated directly with the person account. Also, the ID of the corresponding person contact record is stored in the [`PersonContactId`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm#i1438646) field on the person account.

Review these considerations for person account record types before working with them.

- You can query all records with a person account record type.

  

  ```codesegment
  SELECT Name, SobjectType,IsPersonType
    FROM RecordType
    WHERE SobjectType='Account' AND IsPersonType=True

  ```

- If you issue a [`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md) call against an account, the results return the root object type in the `SojbectType` field. The returned value is always [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm).
- You can modify a person contact but you can’t create or delete a person contact. You also can’t change the person contact record type. Instead, delete or modify the account.
- Since these kinds of contacts don’t have their own record detail page, clients must redirect users to the corresponding person account ( [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm)) page. SOSL results don’t include any of the contact fields enabled when [`IsPersonAccount`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm#i1438064) is set to `true`. The contact [`ReportsToId`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contact.htm#i1447142) field isn’t visible.
- If you delete the account, the contact is also deleted. You can’t directly delete the contact. Instead, delete the account.
- To set field-level security on a Person Account field, set security on the corresponding Contact field. The Person Account field inherits the same security setting from the Contact field. You can't specify a different security setting on a Person Account field compared to the corresponding Contact field.
- You can’t change the record type of a person contact. You can change the record type of an account across record type families (typically performed when migrating business accounts to person accounts, but the reverse operation is also supported). When you change the record type from a business account to a person account, the person contact is created. When you change the record type from a person account to a business account, the person fields are set to null, and the person contact becomes a regular contact with the same parent account it had before the change.

  **note:** You can’t change record types across record type families in the Salesforce user interface.

- If you change the record type of a business account to a person account using either [`update()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-update.md) or [`upsert()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-upsert.md), you can’t make any other changes to fields in that account in the same call. Otherwise, the fault [`INVALID_FIELD_FOR_INSERT_UPDATE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) results. However, you can change record type values from one person account record type to another, or from one business account record type to another, in the same call with other changes.
- When converting a business account to a person account, there must be a one-to-one relationship between each business account record and its corresponding contact record. Furthermore, fields common to both records such as `Owner` and `Currency` must have identical values.
- Workflow and validation formulas don’t fire during a change in record types from or to person accounts.
- When you change a business account to a person account, valid records are changed and invalid records show an error in the results array.
- When you change a person account to a business account, no validation is performed.
- [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describelayout.md) for version 7.0 and below returns the default business account record type as the default record type even if the tab default is a person account record type. In version 8.0 and after, it will always be the tab default.
- [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describelayout.md) for version 7.0 and below doesn’t return any person account record types.
- [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobject.md) for version 7.0 and below show [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) objects as not creatable if the profile doesn’t have access to any business record types.
- After conversion, the new person accounts will have unique one-to-one relationships with the contact records that formed them. As is true for all person accounts, no other contacts can be related to a person account.
- After conversion, any existing account field history information remains on the person accounts. Any existing contact field history information is retained on the contact but isn’t added to the person accounts field history.

For more information about person accounts, see Salesforce Help.
