---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da28e6566dead3baa7aba537ff8fbaf2c7402226681ecbac289fcace05998879
title: Scheduling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/requests-ls-scheduling.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/requests-ls-scheduling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af4bed71f3c62e5591f3dcfa46d6b25b0d9f48677149f6f40a930c2f526a5e35
products:
  - Salesforce Platform
---

# Scheduling

Returns a list of available Salesforce Scheduler REST resources and corresponding URIs. This resource is available in REST API version 45.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/scheduling/`

**Formats:** JSON, XML

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

## Example

**Example Response Body**

```nolang

{
  "getAppointmentCandidates" : "/services/data/v68.0/scheduling/getAppointmentCandidates",
  "getAppointmentSlots" : "/services/data/v68.0/scheduling/getAppointmentSlots"
}
```

