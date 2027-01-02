---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0deff120208be7c1d123e4d7559c0b7036a7b6461829475f460ae3f83b5dd22
title: Session-Based Permission Set Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-activate-session-permission-set.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-activate-session-permission-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f82eea5161a9867e1fe2d1c0597999bbfdd0584934648ff764bfd8ca6ff5863
products:
  - Salesforce Platform
---

# Session-Based Permission Set Actions

Activate or deactivate a session-based permission set for the current user's API session.

This object is available in API version 40.0 and later.

This action activates or deactivates the provided permission set for the current user's API session. The activation or deactivation doesn't affect other sessions. The permission set must already be assigned to the current user.

## Supported REST HTTP Methods

**URIs:**

-   Activate session-based permission set: `/services/data/vXX.X/actions/standard/activateSessionPermSet`
-   Deactivate session-based permission set: `/services/data/vXX.X/actions/standard/deactivateSessionPermSet`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`PermSetName`|string|Required. Specifies the developer name of the permission set.|
|`PermSetNamespace`|string|Optional. Specifies the namespace of the permission set.|

## Outputs

None.

