---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcc2dbb8aa0948a34375f24b01162a96bc62f18d79a478310675bee7aa59a566
title: getRecordAlerts(parentId, whatId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/methods/apex-connectapi-recordalert-getrecordalerts-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-recordalert-getrecordalerts-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edcf507dc99db9eb67b0ba93933ac74a36513c4eb2162a7f9bb73ea3af33e2dc
products:
  - Industry Solutions
---

# `getRecordAlerts(parentId, whatId)`

Retrieve a list of active record alerts.

## API Version

54.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RecordAlertCollectionRepresentation getRecordAlerts(String parentId, String whatId)`


## Parameters

- _parentId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The related parent record ID on which a record alert is created.

- _whatId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The Salesforce object record ID on which a record alert is created.

## Return Value

Type: [`ConnectApi.RecordAlertCollection`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-record-alert-collection.md)

## Example

To fetch alerts that have _parentId_



```nolang
ConnectApi.RecordAlertCollectionRepresentation recordAlerts = ConnectApi.RecordAlert.getRecordAlerts(‘<parentId>’, null);
```

To fetch alerts that have _whatId_



```nolang
ConnectApi.RecordAlertCollectionRepresentation recordAlerts = ConnectApi.RecordAlert.getRecordAlerts(null, ‘<whatId>’);
```

To fetch alerts that have _parentId_ and _whatId_



```nolang
ConnectApi.RecordAlertCollectionRepresentation recordAlerts = ConnectApi.RecordAlert.getRecordAlerts(‘<parentId>’, ‘<whatId>’);

```
