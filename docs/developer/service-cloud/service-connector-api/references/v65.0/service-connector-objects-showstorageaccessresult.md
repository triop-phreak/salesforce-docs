---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fce24d54b33367eefeaf1e09e6d06b7915a6043fe0d70d9feeb2d90471b4b323
title: ShowStorageAccessResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-showstorageaccessresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-showstorageaccessresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04a8cb182ecaf02ecb41e1beb07631e0f5446ed1e8467660e91073373f3e04b9
products:
  - Service Cloud
---

# ShowStorageAccessResult

Result returned by publishEvent when the event type is `SHOW_STORAGE_ACCESS`.

## Signature

`ShowStorageAccessResult`

## Fields

| Field            | Type    | Description                                             | Required |
| ---------------- | ------- | ------------------------------------------------------- | -------- |
| success          | boolean | Indicates whether the operation completed successfully. | No       |
| showLogin        | boolean | True if the softphone should display a login iframe.    | No       |
| loginFrameHeight | number  | The desired height (in pixels) of the login iframe.     | No       |
