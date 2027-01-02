---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd14dd0a27f89c93d570187d2d67e0cc5127b982ad2dead64ea3ad1108eb6a8e
title: PartyRelationshipGroup DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-partyrelationshipgroup_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-partyrelationshipgroup_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82b5e0450ebead8a1bff7fd74163b43fa0f7d7e71a061fda9cdf3b9a895e5f88
products:
  - Data 360
---
# PartyRelationshipGroup DLO Mappings

The PartyRelationshipGroup object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PartyRelationshipGroup](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRelationshipGroup_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Account DMO Object
The PartyRelationshipGroup DLO is mapped to the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountdmo-dmo.md).


![Mapping diagram for PartyRelationshipGroup DLO to Account DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRelationshipGroup_to_AccountDmo_def_v3.svg '{"class": "image-lg"}')
* The PartyRelationshipGroup DLO field **AccountId** maps to the Account DMO Object **Id** field.
* The PartyRelationshipGroup DLO field **AccountId** maps to the Account DMO Object **PartyId** field.
* The PartyRelationshipGroup DLO field **CreatedDate** maps to the Account DMO Object **CreatedDate** field.
* The PartyRelationshipGroup DLO field **DataSource** maps to the Account DMO Object **DataSourceId** field.
* The PartyRelationshipGroup DLO field **DataSourceObject** maps to the Account DMO Object **DataSourceObjectId** field.
* The PartyRelationshipGroup DLO field **Description** maps to the Account DMO Object **Description** field.
* The PartyRelationshipGroup DLO field **EndDate** maps to the Account DMO Object **EndDate** field.
* The PartyRelationshipGroup DLO field **GroupIncome** maps to the Account DMO Object **GroupIncome** field.
* The PartyRelationshipGroup DLO field **GroupSize** maps to the Account DMO Object **GroupSize** field.
* The PartyRelationshipGroup DLO field **LastModifiedDate** maps to the Account DMO Object **LastModifiedDate** field.
* The PartyRelationshipGroup DLO field **Name** maps to the Account DMO Object **NameInterfaceField** field.
* The PartyRelationshipGroup DLO field **Mapped_Primary_Address** maps to the Account DMO Object **BillContactAddressId** field.
* The PartyRelationshipGroup DLO field **Mapped_Primary_Address** maps to the Account DMO Object **ShippingAddressId** field.
* The PartyRelationshipGroup DLO field **Type** maps to the Account DMO Object **AccountTypeId** field.

## Mappings to the Party DMO Object
The PartyRelationshipGroup DLO is mapped to the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partydmo-dmo.md).


![Mapping diagram for PartyRelationshipGroup DLO to Party DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRelationshipGroup_to_PartyDmo_def_v3.svg '{"class": "image-lg"}')
* The PartyRelationshipGroup DLO field **DataSourceObject** maps to the Party DMO Object **DataSourceObjectId** field.
* The PartyRelationshipGroup DLO field **DataSource** maps to the Party DMO Object **DataSourceId** field.
* The PartyRelationshipGroup DLO field **Id** maps to the Party DMO Object **HouseholdId** field.
* The PartyRelationshipGroup DLO field **Id** maps to the Party DMO Object **Id** field.
* The PartyRelationshipGroup DLO field **Type** maps to the Party DMO Object **PartyType** field.

## Mappings to the Household DMO Object
The PartyRelationshipGroup DLO is mapped to the [Household DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-householddmo-dmo.md).


![Mapping diagram for PartyRelationshipGroup DLO to Household DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PartyRelationshipGroup_to_HouseholdDmo_def_v3.svg '{"class": "image-lg"}')
* The PartyRelationshipGroup DLO field **Category** maps to the Household DMO Object **HouseholdCategory** field.
* The PartyRelationshipGroup DLO field **DataSource** maps to the Household DMO Object **DataSourceId** field.
* The PartyRelationshipGroup DLO field **DataSourceObject** maps to the Household DMO Object **DataSourceObjectId** field.
* The PartyRelationshipGroup DLO field **GroupIncome** maps to the Household DMO Object **HouseholdIncome** field.
* The PartyRelationshipGroup DLO field **GroupSize** maps to the Household DMO Object **HouseholdSize** field.
* The PartyRelationshipGroup DLO field **Id** maps to the Household DMO Object **Id** field.
* The PartyRelationshipGroup DLO field **Id** maps to the Household DMO Object **PartyId** field.
* The PartyRelationshipGroup DLO field **Name** maps to the Household DMO Object **NameInterfaceField** field.
