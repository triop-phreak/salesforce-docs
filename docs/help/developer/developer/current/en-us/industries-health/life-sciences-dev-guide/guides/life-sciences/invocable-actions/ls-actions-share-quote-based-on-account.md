---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be6fb53ebadc6d9a6b6ab0e27c963bf0926780dcfaa8a63ee895bab3b53c97f6
title: Share Quote Based on Account Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-share-quote-based-on-account.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-share-quote-based-on-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcdd395dcb3ac8ca49d13c3afb1b1200b08452a31bae13add59a8f6535656b7a
products:
  - Life Sciences
---

# Share Quote Based on Account Action

Synchronizes Quote sharing with Account sharing by querying AccountShare records for the specified Quote account ID and upserting the corresponding QuoteShare records.

This action is available in API version 68.0 and later.

This action only modifies records where the `RowCause` is set to `LSC4CEAutoShare`. It is designed for use in record-triggered flows (after save) and scheduled batch jobs for bulk processing.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/shareQuoteBasedOnAccount`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|String|Required<br/>ID of the Quote record to be shared.|
|`accessLevel`|String|Required<br/>Level of access granted for the shared Quote. Valid values are `Edit` and `Read`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`shareRecordsCreated`|Integer|Number of Quote share records created based on the account sharing information.|
|`shareRecordsUpdated`|Integer|Number of Quote share records updated based on the account sharing information.|
|`shareRecordsDeleted`|Integer|Number of Quote share records deleted based on the account sharing information.|
|`isSuccess`|Boolean|Indicates whether the Quote sharing operation completed successfully (`true`) or not (`false`).|

## Example

Sample Request


```nolang
{
          "inputs": [
          {
          "recordId": "0Q0xx0000004C92GAE",
          "accessLevel": "Read"
          }
          ]
          }
        
```

Sample Response


```nolang
[
          {
          "actionName": "shareQuoteBasedOnAccount",
          "errors": null,
          "isSuccess": true,
          "outputValues": {
          "shareRecordsCreated": 2,
          "shareRecordsUpdated": 0,
          "shareRecordsDeleted": 0,
          "isSuccess": true
          }
          }
          ]
        
```

