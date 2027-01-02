---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 331e74fc4cf65c50e476ffdd4cceeafb12600d218102b061c3423fcad372a1d4
title: Change Events for Person Accounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-person-account.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd6f1154d9b806dbb6a30e44722c307fe624efe76d25fea6c93e868eb85ae3b
products:
  - Salesforce Platform
---

# Change Events for Person Accounts

Because a person account record combines fields from an account and a contact, changing a person account results in two change events: one for the account and one for the contact, provided that both objects are selected for change data capture. The two change events are generated for all changes to a person account, including create, update, delete, and undelete operations.

**note:** To receive change events for person account records, enable both Account and Contact for change data capture. If only Account is selected and a person account is updated, the account change event doesn’t contain the fields that stem from the contact. Examples of such fields are `PersonAssistantName`, which corresponds to the contact `AssistantName` field, or a contact custom field. This behavior doesn’t apply when creating or undeleting a person account—the account change event contains the contact fields even if Contact isn’t selected for capture.

-   **[Creating and Undeleting a Person Account](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-create.md)**  


    When creating or undeleting a person account, the account change event contains both account and contact fields. It contains account record fields and some fields from the contact record. The contact fields that the account change event includes are all custom contact fields and some standard contact fields, which start with the Person prefix.

-   **[Updating a Person Account](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-update.md)**  


    When updating a person account, two change events are generated, one for the account and one for the contact, regardless which fields changed. Salesforce always updates the LastModifiedDate system field in both the account and contact even if the field updated is only in one of the underlying records.

-   **[Converting an Account](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-convert.md)**  


    If a person account is converted to a business account through the API by modifying the record type ID, a change event for the account is generated. This change event contains the new record type ID of the account.

-   **[Deleting a Person Account](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account-delete.md)**  


    When deleting a person account, two change events are generated: one for the deleted account and one for the deleted contact. The change events don’t contain record fields. They contain only event header fields.


**See Also**  


-   [*Salesforce Help*: Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=5)
-   [Select Objects for Change Notifications in the User Interface](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-select-objects.md)
-   [Select Objects for Change Notifications with Metadata API and Tooling API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-object-selections-metadata.md)

