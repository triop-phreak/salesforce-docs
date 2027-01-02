---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6026b44b2c1753b68171d304c399cf82dc85aa3375e3ff85d551881819cb90f1
title: Contract DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contract_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contract_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5165bac4501ac78f2d5473f510829e9b8808f390116891948210824289a4c8ad
products:
  - Data 360
---
# Contract DLO Mappings

The Contract object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Contract](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contract_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the Contract DMO Object
The Contract DLO is mapped to the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contractdmo-dmo.md).


![Mapping diagram for Contract DLO to Contract DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contract_to_ContractDmo_def_v2.svg '{"class": "image-lg"}')
* The Contract DLO field **Id** maps to the Contract DMO Object **Id** field.
* The Contract DLO field **DataSource** maps to the Contract DMO Object **DataSourceId** field.
* The Contract DLO field **DataSourceObject** maps to the Contract DMO Object **DataSourceObjectId** field.
* The Contract DLO field **SfdcOrganizationId** maps to the Contract DMO Object **InternalOrganizationId** field.
* The Contract DLO field **CurrencyIsoCode** maps to the Contract DMO Object **cdp_sys_record_currency** field.
* The Contract DLO field **ContractNumber** maps to the Contract DMO Object **ContractNumber** field.
* The Contract DLO field **Status** maps to the Contract DMO Object **ContractStatus** field.
* The Contract DLO field **StartDate** maps to the Contract DMO Object **StartDateTime** field.
* The Contract DLO field **EndDate** maps to the Contract DMO Object **EndDateTime** field.
* The Contract DLO field **AccountId** maps to the Contract DMO Object **CustomerAccountId** field.
* The Contract DLO field **ShippingAddress** maps to the Contract DMO Object **ShipToAddressId** field.
* The Contract DLO field **OwnerId** maps to the Contract DMO Object **ContractOwnerId** field.
* The Contract DLO field **ContractOwnerObjectTxt** maps to the Contract DMO Object **ContractOwnerObject** field.
* The Contract DLO field **ContractTerm** maps to the Contract DMO Object **ContractTermNumber** field.
* The Contract DLO field **RenewalTerm2** maps to the Contract DMO Object **RenewalTerm2Number** field.
* The Contract DLO field **RenewalTermUnit** maps to the Contract DMO Object **RenewalTermUom** field.
* The Contract DLO field **BillingAddress** maps to the Contract DMO Object **BillToAddressId** field.
* The Contract DLO field **ActivatedDate** maps to the Contract DMO Object **ActivatedDate** field.
* The Contract DLO field **ProgramId** maps to the Contract DMO Object **ProgramId** field.
