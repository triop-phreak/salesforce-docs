---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d31c178e27979a5dd562cb37c14194134628214e9b15d1674c85903648a6f03a
title: Search Contacts and Addresses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/fetchContactsAddressesBySearchCriteria.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/fetchContactsAddressesBySearchCriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91e25f059b33f1a776cfa40b57320395d64e89973b9966bc653c986536e69751
products:
  - Marketing Cloud Engagement
---
# Search Contacts and Addresses

Fetch all contacts that match the filter criteria you specify.

To retrieve contacts, issue a POST request to `/contacts/v1/addresses/search/{attributeName}`.

## URL Parameters

| Name            | Type   | Description                                                                                                                                                                                              |
| --------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attributeName` | string | Required. The attribute used in the search criteria. Possible values: <ul><li>`ContactKey`</li><li>`LastModifiedDate`</li><li>`Source`</li><li>`Channel`</li><li>`Status`</li><li>`AudienceID`</li></ul> |

## Request Body Properties

| Name                      | Type   | Description                                                                                                                                                                                                                                           |
| ------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `filterConditionOperator` | string | Required. The operator to use in the filter. The only supported value is `Is`.                                                                                                                                                                        |
| `filterConditionValue`    | string | Required. The value to filter by. When you use the `LastModifiedDate` attribute, separate the values for start and end date in the filter condition with `and`. The `Channel` attribute supports these values: `MOBILE`, `PUSH`, `LINE`, and `EMAIL`. |

This example shows a JSON request body that filters results to include only contacts modified between two dates.

```json
{
  "filterConditionOperator": "Is",
  "filterConditionValue": "2026-05-20T23:25:00 and 2026-07-20T23:25:00"
}
```

## Responses

| Status      | Name                                        | Type    | Description                                                                                                 |
| ----------- | ------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| **200**     | &nbsp;                                      | &nbsp;  | **Successfully retrieved contacts and associated addresses**                                                |
| &nbsp;      | `pageNumber`                                | integer | The page number of results retrieved.                                                                       |
| &nbsp;      | `pageSize`                                  | integer | The number of results returned in each page of results.                                                     |
| &nbsp;      | `addresses`                                 | array   | An array of all address objects retrieved.                                                                  |
| &nbsp;      | `addresses.contactID`                       | object  | An object that contains the type and value of the contact ID associated with the address.                   |
| &nbsp;      | `addresses.contactKey`                      | object  | An object that contains the type and value of the contact key associated with the address.                  |
| &nbsp;      | `addresses.addressTypeID`                   | integer | The type of the retrieved address. Possible values: `1` (email), `4` (mobile), `9` (push), and `10` (Line). |
| &nbsp;      | `addresses.addressID`                       | object  | An object that contains the type and value of the address ID.                                               |
| &nbsp;      | `addresses.addressKey`                      | object  | An object that contains the type and value of the address key.                                              |
| &nbsp;      | `addresses.status`                          | integer | The status of the retrieved address                                                                         |
| &nbsp;      | `addresses.ordinal`                         | integer | The ordinal value of the retrieved address                                                                  |
| &nbsp;      | `addresses.source`                          | integer | The source value of the retrieved address                                                                   |
| &nbsp;      | `addresses.modifiedDate`                    | string  | The date when the retrieved address was last modified                                                       |
| &nbsp;      | `addresses.valueSets`                       | array   | An array of objects that contain the attribute values for the address                                       |
| &nbsp;      | `addresses.valueSets.definitionID`          | string  | The ID of the value set definition                                                                          |
| &nbsp;      | `addresses.valueSets.definitionKey`         | string  | The key of the value set definition                                                                         |
| &nbsp;      | `addresses.valueSets.definitionName`        | string  | The name of the value set definition                                                                        |
| &nbsp;      | `addresses.valueSets.values`                | array   | An object array that contains the property definition and attribute information for the address             |
| &nbsp;      | `addresses.valueSets.values.definitionID`   | string  | The value definition ID of an attribute for the address                                                     |
| &nbsp;      | `addresses.valueSets.values.definitionKey`  | string  | The value definition key of an attribute for the address                                                    |
| &nbsp;      | `addresses.valueSets.values.definitionName` | string  | The value definition name of an attribute for the address                                                   |
| &nbsp;      | `addresses.valueSets.values.valueID`        | string  | A unique ID that represents an attribute of the retrieved address                                           |
| &nbsp;      | `addresses.valueSets.values.innerValue`     | string  | The value of a retrieved attribute for the retrieved address                                                |
| &nbsp;      | `requestServiceMessageID`                   | string  | The service message ID of the request                                                                       |
| &nbsp;      | `resultMessages`                            | array   | An array of messages generated while processing the request                                                 |
| &nbsp;      | `serviceMessageID`                          | string  | The service message ID of the response                                                                      |
| &nbsp;      | &nbsp;                                      | &nbsp;  | &nbsp;                                                                                                      |
| **default** | &nbsp;                                      | &nbsp;  | **Unexpected error**                                                                                        |
| &nbsp;      | `pageNumber`                                | integer | The page number of results retrieved                                                                        |
| &nbsp;      | `pageSize`                                  | integer | The number of results returned in each page of results                                                      |
| &nbsp;      | `hasErrors`                                 | boolean | Indicates that errors occurred while processing the request                                                 |
| &nbsp;      | `requestServiceMessageID`                   | string  | The service message ID of the request                                                                       |
| &nbsp;      | `resultMessages`                            | array   | An array of error messages generated while processing the request                                           |
| &nbsp;      | `serviceMessageID`                          | string  | The service message ID of the response                                                                      |
