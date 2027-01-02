---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ac515fe88f65348a322b0e7008cc98bfd7dc2b23c6357050c4e8d9b4e86c30f
title: Overflow Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-other-events-overflow.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-overflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a4699d3c49939cce999c428701cb8b49edaa99f148c9d7a4f13c1686e84f1ec
products:
  - Salesforce Platform
---

# Overflow Events

To capture changes more efficiently, overflow events are generated for single transactions that exceed a threshold.

The first 100,000 changes generate change events. The set of changes beyond that amount generates one overflow event for each entity type included in that set. An overflow event is generated when a single transaction contains more than 100,000 changes. An overflow event contains only header fields. The changeType field header value is `GAP_OVERFLOW` instead of the specific type of change. The object type corresponding to the change is in the `entityName` field. An overflow event doesn’t include details about the change, such as the record fields or record ID.

A record creation, deletion, or undeletion counts as one change toward the threshold. In a record update, each field change counts toward the overflow threshold. For example, if three field values are modified in one record update, they count as three operations against the overflow threshold.

Transactions with a high volume of operations aren’t frequent, but they can occur in certain situations, such as for a recurring event with hundreds of occurrences and attendees. Another example is a cascade delete of accounts associated with many opportunities, contacts, and activities that results in deleting many more records in the same transaction. If the cascade delete results in the deletion of 120,000 account, opportunity, contact, and activity records in the same transaction, the deletions of the first 100,000 records generate delete change events. The remaining 20,000 records generate one overflow event for each unique entity.

**note:** Because changes are sometimes merged in one change event, the number of generated change events isn’t always equal to the number of changes. For example, the consecutive deletion of accounts can be merged into one change event. For more information, see the `recordIds` field in [ChangeEventHeader Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-event-fields-header.md). If Apex triggers fire and create other records, more change events are generated in the same transaction. For more information, see [Merged Change Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-merged-events.md).

For more information about handling overflow events, see [How to Handle an Overflow Event](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-replication-steps.md#how-to-handle-an-overflow-event) in [Transaction-Based Replication Steps](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-replication-steps.md).


## Example

This overflow event is for an account and contains information about the change in the header. The change type is `GAP_OVERFLOW`. The record ID for the change is always set to `000000000000000AAA`, which is the empty record ID.

```json
{
  "ChangeEventHeader": {
    "entityName": "Account",
    "recordIds": [
      "000000000000000AAA"
    ],
    "changeType": "GAP_OVERFLOW",
    "changeOrigin": "com/salesforce/api/soap/61.0;client=Workbench/",
    "transactionKey": "000a5148-405c-21fe-86ce-03205d7404ad",
    "sequenceNumber": 6,
    "commitTimestamp": 1714417568000,
    "commitNumber": 72784848482,
    "commitUser": "005ZM000000M6o1YAC",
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

