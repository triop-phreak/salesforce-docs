---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ff0a63bc55fd328116c974360f6523243a68630f9c625dc095ebac6cc748d85
title: Standard Object Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bbc5c402245b1e9ad31641f46df6fe93cd09bab2edfced34dd7de4ca3b6ad70
products:
  - Salesforce Platform
---

# Standard Object Notes

Learn about the characteristics of change events for some standard objects and the fields included in the event messages.

-   **[Change Events for Tasks and Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event.md)**  


    You can receive change events for single and recurring tasks and calendar events, including events with invitees.

-   **[Change Events for Person Accounts](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-person-account.md)**  


    Because a person account record combines fields from an account and a contact, changing a person account results in two change events: one for the account and one for the contact, provided that both objects are selected for change data capture. The two change events are generated for all changes to a person account, including create, update, delete, and undelete operations.

-   **[Change Events for Users](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-user.md)**  


    The user and email preferences in change events include only the preferences that are enabled (set to true) without their Boolean values. Preferences that are disabled (set to false) are not included in the event payload.

-   **[Change Events for Lead Conversion](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-lead-conversion.md)**  


    Converting a lead results in the creation of an account, a contact, and optionally an opportunity, and also a lead update. When converting a lead, the change event for the lead update includes fields specific to the conversion.

-   **[Change Events for PricebookEntry](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-pricebookentry.md)**  


    The Create Change Events payload does not include the system fields (sCreatedById, CreatedDate, LastModifiedById, and LastModifiedDate). This is due to the highly customized nature of the PricebookEntry object, which prevents these specific fields from being captured at the time the event is generated.


