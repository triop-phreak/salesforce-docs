---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13d71f8e52a11c09049ffef0430866b094a95a0e8811feb9aa1d79a81f83acbc
title: wkfsl__Territory_Parent_Update_Evt__e
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkfsl-sforce-api-objects-wkfsl__territory-parent-update-evt__e.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-sforce-api-objects-wkfsl__territory-parent-update-evt__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cba4a5a8c56e08379257d21eda3928aff6bfd019503705d418fe76f782e5bfc
products:
  - Work.com
---

# wkfsl\_\_Territory_Parent_Update_Evt\_\_e

This event is triggered when the parent territory field on the service territory is updated. When service territories are copied from location records during setup, the event triggers to link a territory to its parent territory. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

| Field                   | Type     | Properties       | Description                                                                                                                                   |
| ----------------------- | -------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| ReplayId                | string   | Nillable         | This field is populated by the system when the event is delivered to subscribers. It refers to the position of the event in the event stream. |
| wkfsl\_\_jsonField\_\_c | textarea | Create, Nillable | An event message in JSON format. This field contains the JSON blob of the service territories being updated.                                  |
