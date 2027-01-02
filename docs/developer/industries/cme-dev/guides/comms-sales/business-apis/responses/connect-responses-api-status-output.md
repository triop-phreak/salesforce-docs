---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc0637592584a756f63d5b74f24a84671d699bfec66260423cbe0b9da66757c
title: API Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-api-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-api-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82828efa9d1d42c391ce0a8139d83848c1ef1b2fd427715e0ec61328a0f119e5
products:
  - Industry Solutions
---

# API Status

Output representation of the API status.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`messages`|[CPQ Message](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-cpq-message-output.md)[]|Status messages of the API execution.|Small, 60.0|60.0|
|`status​Code`|String|Status code of the API execution.|Small, 60.0|60.0|
|`status​Message`|String|Display label for the API status.|Small, 60.0|60.0|

