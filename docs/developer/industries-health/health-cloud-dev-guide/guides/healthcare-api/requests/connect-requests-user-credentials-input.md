---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe9ba5c20cfa3e7dcc20e4bb32cb99c4b11e50af6eb282ce402064ca9a1184e
title: User Credentials Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-user-credentials-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-user-credentials-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 745b26d26fef7c072b97ee4c22672790976565deb9387f0df3480a9a32c28a11
products:
  - Life Sciences
---

# User Credentials Input

Input representation of the user credentials to perform digital verification.

## JSON example


```nolang
{
  "userCredentials": {
    "loginId": "david.chavez@salesforce.com",
    "password": "123456"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`loginId`|String|Login ID or username used by the user to authenticate for the digital verification.|Required|60.0|
|`password`|String|Password used by the user to authenticate for the digital verification.|Required|60.0|

