---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f424f20d033fc138085ca02c5c78ce6b412fb3ac78a35e3830abcd531294bd
title: Process Rebate CSV Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-rebates-process-csv.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-rebates-process-csv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07ed25c2f9c218c0a46b692b57e54f017d97ed2ebdaa8a934f33e17c9c0077ac
products:
  - Sales Cloud
---

# Process Rebate CSV Files

Process an uploaded CSV file using Bulk API 2.0 and convert the file’s data into records in the target object.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/rebatesProcessCSV`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|ID|Required. The ID of the received document record that includes the CSV file to be converted.|
|`entityAPIName`|string|Required. The API name of the target object that receives the processed CSV file records.|
|`lineEnding`|string|Optional. The line ending request header that specifies whether the line endings can be read either as line feeds (LFs) or as line feeds (CRLFs) for fields of type Text Area and Text Area (Long). The default value is `LF`.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[{
      "recordId": "0io4S000000TPsyQAG",
      "entityAPIName" : "TransactionJournal"
   }]
}
```

**Sample Response**

```nolang
{
   "errors":null,
   "isSuccess":true,
}
```

