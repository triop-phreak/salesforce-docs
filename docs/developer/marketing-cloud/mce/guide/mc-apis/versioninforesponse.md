---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8029277f558cd8081f898e1482e967b94749b372dc1a4543421e242a0098d38
title: VersionInfoResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/versioninforesponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/versioninforesponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eebbab171315d4a7b8fe419c484a06a3888c2fee5405de9de9ca315edaed83b0
products:
  - Marketing Cloud Engagement
---
# VersionInfoResponse

Contains information about an object version.

## Properties

| Name             | Data Type                                                      | Description                                             |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------- |
| `Notes`          | String                                                         | Deprecated.                                             |
| `Version`        | String                                                         | Provides the version number in a version info request.  |
| `VersionDate`    | DateTime                                                       | Provides the version date in a version info request.    |
| `VersionHistory` | Array of [VersionInfoResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/versioninforesponse.md) objects | Provides the version history in a version info request. |
