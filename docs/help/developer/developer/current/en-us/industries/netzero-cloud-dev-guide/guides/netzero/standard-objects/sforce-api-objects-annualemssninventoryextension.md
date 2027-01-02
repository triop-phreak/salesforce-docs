---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0c9320767b72dfac2cc9b5bd391a4510638d56dd5ac71973fd39db080cf8f46
title: AnnualEmssnInventoryExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-annualemssninventoryextension.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-annualemssninventoryextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a73141012c25eb9480f8b15c490771a32819c5d2536528b44acb32042f24411
products:
  - Net Zero
---

# AnnualEmssnInventoryExtension

Represents additional information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e). This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocScope1EmssnCmclBuildings

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions allocated to stationary assets of type commercial building.

### AllocScope1EmssnDataCenters

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions allocated to stationary assets of type data center.

### AllocScope1EmssnFleetVehicles

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions allocated to vehicle assets of type fleet vehicle.

### AllocScope1EmssnPrivateJets

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions allocated to vehicle assets of type private jet.

### AllocScope2EmssnFleetVehicles

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 2 emissions allocated to vehicle assets of type fleet vehicle.

### AllocScope2EmssnPrivateJets

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 2 emissions allocated to vehicle assets of type private jet.

### AllocScope2LocBsdEmssnCmclBld

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The location-based scope 2 emissions allocated to stationary assets of type commercial building.

### AllocScope2LocBsdEmssnDataCtr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The location-based scope 2 emissions allocated to stationary assets of type data center.

### AllocScope2MktBsdEmssnCmclBld

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The market-based scope 2 emissions allocated to stationary assets of type commercial building.

### AllocScope2MktBsdEmssnDataCtr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The market-based scope 2 emissions allocated to stationary assets of type data center.

### AllocScope3EmssnDnstrmLsdAst

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to downstream leased assets across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp1EmssnWstGenInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions allocated to waste generated in operations.

### AllocScp3EmssnBusTrvl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to business travel across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnCptlGoods

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to capital goods across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnDnstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to downstream transportation and distribution across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnEmpCommute

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to employee commute across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnFranchises

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to franchises across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnFuelEnrgyActvty

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to fuel energy and activity across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnInvestments

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to investments across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnProcSoldPrdct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to the processing of sold products across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnPurchGoodsSrvcs

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to purchased goods and services across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnUpstrmLsdAst

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to upstream leased assets across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnUpstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to upstream transportation and distribution across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnUseOfSoldPrdct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to the use of sold products across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EmssnWstGenInOper

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to waste generated in operations across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3EndLifeTreatSoldPrdct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of scope 3 emissions allocated to end of life treatment of sold products across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocScp3MktEmssnFuelEnrgy

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 emissions from producing fuel and energy that’s calculated based on the market-based emissions in the related category 3 carbon footprint record or the override value.

### AllocScp3UncategorizedEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of uncategorized scope 3 emissions across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocSuplScope3DnstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of supplemental scope 3 downstream emissions across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocSuplScope3Emission

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of supplemental scope 3 emissions across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AllocSuplScope3UpstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of supplemental scope 3 upstream emissions across the stationary asset carbon footprint, vehicle asset carbon footprint, and scope 3 carbon footprint.

### AnnualEmissionInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The annual emissions inventory related to the annual emissions inventory extension record. This field is a relationship field.
-   **Relationship Name**: AnnualEmissionInventory
-   **Relationship Type**: Master-detail
-   **Refers To**: AnnualEmssnInventory (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AnnualEmssnInventoryExtensionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [AnnualEmssnInventoryExtensionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

