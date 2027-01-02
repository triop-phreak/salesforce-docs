---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de9b7e563c580a9517a9ee67a41630d7cea2dbae4387ede6cb89806610c78193
title: Close Managed Event (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-close-managed-event.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-close-managed-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc067d4f7ee62b0c6c010dddfccebf2f88c651c3cd741a7af0b385b5f92a5084
products:
  - Life Sciences
---

# Close Managed Event (POST)

Close a managed event and set its final status. A successful request returns no response body.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.



## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/actions/close
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/actions/close
```

## Available Version

69.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|

## Request Body for POST



```json
{
  "status": "Closed"
}
```

|Name|Type|Description|Required|
|---|---|---|---|
|`status`|String|The final status to set on the managed event (MngEvent). Must be one of the closed statuses that admins configure in the managed event org-level settings.|Required|

## Response Body for POST


