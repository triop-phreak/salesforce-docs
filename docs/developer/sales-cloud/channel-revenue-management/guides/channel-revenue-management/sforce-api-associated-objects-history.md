---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc52ed51542b36ec244f0e0afb39be74f1d2973ac80ac626465a9ced02af0710
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4bf45dd9d1f93d498dc734274aad9be00761f9c6e3015d2942ec4194c60006e
products:
  - Sales Cloud
---

# *StandardObjectName*History

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### StandardObjectNameId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the standard object.

### DataType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Data type of the field that was changed.

### Field

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Name of the field that was changed.

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: New value of the field that was changed.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: Old value of the field that was changed.

## Objects That Follow This Model

These objects follow the standard pattern for associated history objects.

-   [AccountLeadTime](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-accountleadtime.md)
-   [BatchJob](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjob.htm)
-   [BatchJobPart](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjobpart.htm)
-   [BatchJobPartFailedRecord](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjobpartfailedrecord.htm)
-   [PartnerStagedData](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-partnerstageddata.md)
-   [PartnerUnsoldInventory](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-partnerunsoldinventory.md)
-   [PartnerUnsoldInvLedger](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-partnerunsoldinvledger.md)
-   [PtnrInvItmRecon](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvitmrecon.md)
-   [PtnrInvRecon](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvrecon.md)
-   [PtnrInvItmReconTrace](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvitmrecontrace.md)
-   [ProgramRebateTypEligibility](https://developer.salesforce.com/docs/sales/channel-revenue-management/rebates-api/sforce-api-objects-programrebatetypeligibility.md)
-   [TransitTime](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-transittime.md)

