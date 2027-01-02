---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeaa4ce388e897fc6e62cb43c676e57ce44b2deec20c13403c8eebfad33fad6d
title: ExtlRecShrRecordMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlrecshrrecordmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrrecordmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d127f031acfee7ea3bb48ffe70325780d1ca81ce76710f307dbdf24ab277657
products:
  - Salesforce Platform
---
# ExtlRecShrRecordMap

Represents the lead or opportunity being mapped between a partner and vendor for Partner Connect.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ExtlRecShrCnctId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the external record share connection.

This field is a relationship field.
- **Relationship name:** ExtlRecShrCnct
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrCnct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnct.html)

### ExtlRecord

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the lead or opportunity record on the external system.

### InboundStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of imports and updates received.
- **Possible values:**
  - **ImportSuccess** — ImportSuccess
  - **ImportConctExtlRecError** — ImportConctExtlRecError
  - **UpdateSuccess** — UpdateSuccess
  - **UpdateFieldMapError** — UpdateFieldMapError
  - **UpdateConctExtlRecError** — UpdateConctExtlRecError
  - **UpdateUnknownError** — UpdateUnknownError

### InternalRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the lead or opportunity record on the internal system.

This field is a polymorphic relationship field.
- **Relationship name:** InternalRecord
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### IsImported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the record originated on the internal system (`true`) or external system (`false`).

The default value is `false`.
- **Default value:** false

### LastModifiedSent

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp of the last record update between the vendor and partner. This field doesn’t capture when the result is received.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

### OutboundStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of exports, updates, and results received.
- **Possible values:**
  - **ExportSuccess** — ExportSuccess
  - **ExportInProgress** — ExportInProgress
  - **ExportSuccessSkipped** — ExportSuccessSkipped
  - **ExportSuccessPartial** — ExportSuccessPartial
  - **ExportPublishFieldMapError** — ExportPublishFieldMapError
  - **ExportSubscribeFieldMapError** — ExportSubscribeFieldMapError
  - **ExportPublishEventError** — ExportPublishEventError
  - **ExportPublishUnknownError** — ExportPublishUnknownError
  - **ExportSubscribeUnknownError** — ExportSubscribeUnknownError
  - **ExportPublishConnectionError** — ExportPublishConnectionError
  - **UpdateInProgress** — UpdateInProgress
  - **UpdateInProgressUpdateSuccess** — UpdateInProgressUpdateSuccess
  - **UpdatePublishFieldMapErrorUpdateSubscribeRecordNotFound** — UpdatePublishFieldMapErrorUpdateSubscribeRecordNotFound
  - **UpdatePublishFieldMapError** — UpdatePublishFieldMapError
  - **UpdateSubscribeFieldMapError** — UpdateSubscribeFieldMapError
  - **UpdatePublishConnectionError** — UpdatePublishConnectionError
  - **UpdatePublishEventError** — UpdatePublishEventError
  - **UpdatePublishUnknownError** — UpdatePublishUnknownError
  - **UpdateSubscribeUnknownError** — UpdateSubscribeUnknownError

### UniqueRecordKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Record key used internally for indexing. If `IsImported` is `false`, then this field contains the `InternalRecordId` value. If `IsImported` is `true`, this field contains the `ExtlRecord` value.

This field is a calculated field.

