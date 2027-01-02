---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cda70323e190acb52e42d4f12ac0657703182f30e9fad9effa28ffdc38af35cc
title: Record Stage Overview (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/stage-management/resources/connect-resources-record-stage-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-record-stage-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec4f19c4d9e44240b88f7e418255980d0238f5d9d17c52e2702049175994df39
products:
  - Industry Solutions
---

# Record Stage Overview (GET)

Get the list of stages and their associated fulfillment steps for a specific record.

## Resource



```nolang
/connect/stage-management/kanban-view/{recordId}
```

The {recordId} parameter is the ID of the record or the object where the stage management transitions are performed.

## Resource Example



```nolang
https://{yourInstances}.salesforce.com/services/data/v68.0/connect/stage-management/kanban-view/13Xxx0000004DjQEAU
```

{yourInstances} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

GET

## Response Body for GET

[Stage Management Details](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-record-stage-overview-output.md)
