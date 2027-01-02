---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b1d9bc9a1ce85a3c4f6884a397721f7eb42fe0e423cf372829ef9a231292ec6
title: EnrichedField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-enrichedfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-enrichedfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8692606dd1a51592d8adcb87824f0b125a5f86455772b8d8b0d3454a4fc7206
products:
  - Salesforce Platform
---
# EnrichedField

Represents a field selected for Change Data Capture Enrichment for a channel and channel member. A non-empty enriched field is added to an update or delete change event even when not changed.

## Version

Introduced in API version 51.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `POST`, `Query`

## Special Access Rules
- - This object is part of Change Data Capture Enrichment.
- Use the EnrichedField object to query, retrieve, or delete enriched fields. Add an enriched field as part of PlatformEventChannelMember. For more information about Change Data Capture Enrichment and adding enriched fields, see [Enrich Change Events with Extra Fields When Subscribed with CometD](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_enrich_intro.htm) and [Example: Add Event Enrichment Fields with Tooling API](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_enrich_tooling_api.htm) in the Change Data Capture Developer Guide.
- To retrieve or query this object, you must have the View Setup and Configuration permission.
- To delete this object, you must have the Customize Application permission.

## Fields

### ChannelMemberId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the PlatformEventChannelMember that this field is part of. For example, if a field is added to the AccountChangeEvent, which is part of PlatformEventChannelMember, `ChannelMemberId` is the ID of the PlatformEventChannelMember record.
- **Relationship name:** ChannelMember
- **Relationship type:** relationship

### Field

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The name of the field to enrich change events with. For a list of supported field types, see [Enrich Change Events with Extra Fields When Subscribed with CometD](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_enrich_intro.htm) in the *Change Data Capture Developer Guide*.

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

## Usage

To find out which channel members and fields you configured, query the EnrichedField object. For example, this query returns the channel member ID and the selected enriched field on that channel.

```
SELECT ChannelMemberId,Field FROM EnrichedField ORDER BY ChannelMemberId
```

In these query results, the rows returned are ordered by the channel member ID. The first two rows contain two enriched fields on the same channel: the `Industry` field and a custom field, whose value is an ID. The last row is for a different channel member and contains the `Phone` enriched field.

| ChannelMemberId | Field |
| --- | --- |
| 0v8RM00000000JsYAI | Industry |
| 0v8RM00000000JsYAI | 00NRM000001gEx32AE |
| 0v8RM00000000fIYAQ | Phone |

