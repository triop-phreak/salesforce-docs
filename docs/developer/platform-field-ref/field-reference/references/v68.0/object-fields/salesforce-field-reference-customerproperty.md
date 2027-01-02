---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 207dd3fd24aa2b029d195377f2dbf966dae45f5c87f8283689e56591118d8a29
title: CustomerProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-customerproperty.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-customerproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e0765b95849c584190617b27d06c709f27a36d108a704f3d54adfb38dae5eb9
products:
  - Salesforce Platform
---

# CustomerProperty

Represents the insurable and insured properties of a customer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CustomerProperty in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`AnnualMileage`|Expected Annual Mileage|int|9| | | |
|`AssetId`|Asset ID|reference| |18| | |
|`BathroomCount`|Number of Bathrooms|double| | |18|0|
|`BedroomCount`|Number of Bedrooms|double| | |18|0|
|`BuiltUpArea`|Built-Up Area|string| |100| | |
|`CeilingType`|Ceiling Type|picklist| |40| | |
|`City`|City|string| |40| | |
|`ConstructionClass`|Construction Class|picklist| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DaysDrivenTowork`|Days Driven to Work (One Way)|int|9| | | |
|`Description`|Description|textarea| |32000| | |
|`DwellingType`|Dwelling Type|picklist| |40| | |
|`EngineDisplacementVolume`|Engine Displacement Volume|int|9| | | |
|`FactoryPrice`|Factory Price|currency| | |18|2|
|`FairMarketValue`|Fair Market Value|currency| | |18|2|
|`FinancingType`|Financing Type|picklist| |40| | |
|`FloorCount`|Number of Floors|int|9| | | |
|`FloorType`|Floor Type|picklist| |40| | |
|`FoundationType`|Foundation Type|picklist| |40| | |
|`FuelType`|Fuel Type|picklist| |40| | |
|`GarageSpaceCount`|Number of Parking Spaces in Garage|int|9| | | |
|`GarageType`|Garage Type|picklist| |40| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`GrossVehicleWeight`|Gross Vehicle Weight|int|9| | | |
|`Id`|Customer Property ID|id| |18| | |
|`IsBasementIncluded`|Includes Basement|boolean| | | | |
|`IsChimneyIncluded`|Includes Chimney|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPassedSmogCheck`|Passed Smog Check|boolean| | | | |
|`IsSwimmingPoolIncluded`|Includes Swimming Pool|boolean| | | | |
|`KitchenCount`|Number of Kitchens|double| | |18|0|
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LeasePeriod`|Lease Period|int|9| | | |
|`LienHolderName`|Lien Holder Name|string| |255| | |
|`LoadCapacity`|Load Capacity|string| |255| | |
|`Longitude`|Longitude|double| | |18|15|
|`LotArea`|Lot Area|string| |100| | |
|`Make`|Make|string| |255| | |
|`MakeYear`|Make Year|int|9| | | |
|`MilesDrivenToWork`|Miles Driven to Work (One way)|int|9| | | |
|`ModelName`|Model Name|string| |255| | |
|`Name`|Name|string| |255| | |
|`OdometerReading`|Odometer Reading|int|9| | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PassengerSeatCapacity`|Passenger Seat Capacity|int|9| | | |
|`PostalCode`|Postal Code|string| |20| | |
|`PrimaryOwnerId`|Account ID|reference| |18| | |
|`PrimaryUse`|Primary Use|picklist| |40| | |
|`PurchaseDate`|Purchase Date|date| | | | |
|`PurchasePrice`|Purchase Price|currency| | |18|2|
|`RegistrationNumber`|Registration Number|string| |255| | |
|`RegistrationType`|Registration Type|picklist| |40| | |
|`RoofType`|Roof Type|picklist| |40| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransmissionType`|Transmission Type|picklist| |40| | |
|`Vin`|VIN|string| |255| | |
|`YearBuilt`|Year Built|int|9| | | |

## CustomerPropertyFeed

Feed tracking for CustomerProperty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## CustomerPropertyHistory

History for tracked fields of CustomerProperty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomerPropertyId`|Customer Property ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Customer Property History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CustomerPropertyShare

Sharing for CustomerProperty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

