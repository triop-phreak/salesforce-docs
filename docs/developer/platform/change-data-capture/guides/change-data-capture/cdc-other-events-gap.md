---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df10f33edb1c31ac355bbd54daa22c70ce9c08c9580492ef625a0f8d8bc7a09
title: Gap Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-other-events-gap.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-gap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f28171c3e1c96632bbe4a6327149f6afcde4d0ceba5440fc6b09cb4661ab1cef
products:
  - Salesforce Platform
---

# Gap Events

Salesforce sometimes sends gap events instead of change events to inform subscribers about errors, or if it’s not possible to generate change events. A gap event contains information about the change in the header, such as the change type and record ID. It doesn’t include details about the change, such as record fields.

The conditions that cause gap events include:

-   The change event size exceeds the maximum 1 MB message size.
-   Some field type conversions of custom fields. For more information, see [Conversions That Generate a Gap Event](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversion-gap-event.md).
-   When an internal error occurs in Salesforce preventing the change event from being generated.
-   Changes that occur outside the application server transaction and are applied directly in the database. For example, archiving of activities or a data cleanup job in the database. To not miss these operations, gap events are generated to notify you about those changes.

Gap events can have one of these `changeType` values in the event header.

-   `GAP_CREATE`
-   `GAP_UPDATE`
-   `GAP_DELETE`
-   `GAP_UNDELETE`

**note:** A `changeType` value of `GAP_OVERFLOW` means that the event is an overflow event. For more information, see [Overflow Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-overflow.md).

Upon receiving a gap event message, your application can retrieve the Salesforce record using the record ID value to get the current data for your system. For more information about handling gap events, see [How to Handle a Gap Event](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-replication-steps.md#how-to-handle-a-gap-event) in [Transaction-Based Replication Steps](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-replication-steps.md).

The gap event's `transactionKey` represents the internal database transaction ID if the change was applied at the database layer, outside an application server transaction. If the gap event was emitted due to other reasons, such as hitting the 1 MB event size limit or an internal error, the `transactionKey` holds the application server transaction ID.

**note:** If the same type of change occurs on the same Salesforce entity within the same transaction, sometimes multiple gap events are merged into a single gap event. The IDs of the changed records are included in the `recordIds` header field. For more information, see [Merged Change Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-merged-events.md).


## Example

This sample gap event is for an account creation and contains information about the change in the header. The change type is `GAP_CREATE`.

```json
{
  "ChangeEventHeader": {
    "entityName": "Account",
    "recordIds": [
      "001ZM000001n4n5YAA"
    ],
    "changeType": "GAP_CREATE",
    "changeOrigin": "",
    "transactionKey": "000a50de-05dd-07c4-22fb-44b7f9e72ab5",
    "sequenceNumber": 19,
    "commitTimestamp": 1714417112000,
    "commitNumber": 72784468115,
    "commitUser": "005ZM000000Q6ipYAC",
    "nulledFields": [],
    "diffFields": [],
    "changedFields": []
  },
  "Name": null,
  "Type": null,
  "ParentId": null,
  "BillingAddress": null,
  "ShippingAddress": null,
  "Phone": null,
  "Fax": null,
  "AccountNumber": null,
  "Website": null,
  "Sic": null,
  "Industry": null,
  "AnnualRevenue": null,
  "NumberOfEmployees": null,
  "Ownership": null,
  "TickerSymbol": null,
  "Description": null,
  "Rating": null,
  "Site": null,
  "OwnerId": null,
  "CreatedDate": null,
  "CreatedById": null,
  "LastModifiedDate": null,
  "LastModifiedById": null,
  "Jigsaw": null,
  "JigsawCompanyId": null,
  "AccountSource": null,
  "SicDesc": null,
  "External_Account_ID__c": null
}
```

**See Also**  


-   [*SOAP API Developer Guide*: retrieve()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_retrieve.htm)
-   [*Force.com SOQL and SOSL Reference*](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm)

