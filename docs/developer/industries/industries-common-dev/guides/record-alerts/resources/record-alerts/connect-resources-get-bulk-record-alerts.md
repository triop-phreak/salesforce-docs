---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 385e7af065eca16d2a0aa1528121ff51a7f19bf7a3b74b0069da6d0139f3e3e8
title: Bulk Record Alerts (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-get-bulk-record-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-bulk-record-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afaa447dd5ceef6943ecf9055a0e42cd2db4f39f756b2884259d72826d939277
products:
  - Industry Solutions
---

# Bulk Record Alerts (GET)

Retrieve bulk record alerts. Use to fetch bulk record alerts associated with Salesforce objects and parent accounts.

**note:** You cannot use a combination of `whatIds` and `parentIds` to fetch record alerts in bulk.

## Resource



```nolang
/recordalerts/batch
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/recordalerts/batch?
whatIds=03R0000026YJ8uIAG,001R0000026YJ8uIAG,00Dx00000004X2F
```

{yourInstance} is the domain name of your Salesforce instance.



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/recordalerts/batch?
parentIds=03R0000026YJ8uIAG,001R0000026YJ8uIAG,00Dx00000004X2F
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Required or Optional                                                           | Available Version |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------- |
| `parentIds`    | String | The IDs of the related parent records on which record alerts are created.<br>For the supported polymorphic objects, see [RecordAlert](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_recordalert.htm).                                                                                                                                                            | Optional<br>Note: This parameter is required when `whatIds` aren't provided.   | 55.0              |
| `whatIds`      | String | The Salesforce object record IDs on which record alerts are created.<br>Note: For internal alerts, whatId can only be polymorphic objects, including all custom objects. For external alerts, whatId can be any valid Salesforce ID.<br>For the supported polymorphic objects, see [RecordAlert](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_recordalert.htm). | Optional<br>Note: This parameter is required when `parentIds` aren't provided. | 55.0              |

## Response Body for GET

[Record Alert Collection Map](https://developer.salesforce.com/docs/industries/responses/connect-responses-record-alert-collection-map.md)
