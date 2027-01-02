---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23ad00339757593d58a1b2870d7da607e88ade9e9b8430427217385e6dee7239
title: RegulatoryTrxnFee DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-regulatorytrxnfee_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-regulatorytrxnfee_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22e7390dd0b9bf00b7237b54dad4cb9d6ae8e684792786b343ed1842b82b4321
products:
  - Data 360
---
# RegulatoryTrxnFee DLO Mappings

The RegulatoryTrxnFee object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for RegulatoryTrxnFee](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RegulatoryTrxnFee_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RegulatoryTransactionFee DMO Object
The RegulatoryTrxnFee DLO is mapped to the [RegulatoryTransactionFee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-regulatorytransactionfeedmo-dmo.md).


![Mapping diagram for RegulatoryTrxnFee DLO to RegulatoryTransactionFee DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RegulatoryTrxnFee_to_RegulatoryTransactionFeeDmo_def_v3.svg '{"class": "image-lg"}')
* The RegulatoryTrxnFee DLO field **AccountId** maps to the RegulatoryTransactionFee DMO Object **AccountId** field.
* The RegulatoryTrxnFee DLO field **CalculationDate** maps to the RegulatoryTransactionFee DMO Object **CalculationDateTime** field.
* The RegulatoryTrxnFee DLO field **Comments** maps to the RegulatoryTransactionFee DMO Object **CommentsText** field.
* The RegulatoryTrxnFee DLO field **DataSourceObject** maps to the RegulatoryTransactionFee DMO Object **DataSourceObjectId** field.
* The RegulatoryTrxnFee DLO field **DataSource** maps to the RegulatoryTransactionFee DMO Object **DataSourceId** field.
* The RegulatoryTrxnFee DLO field **DueDate** maps to the RegulatoryTransactionFee DMO Object **DueDateTime** field.
* The RegulatoryTrxnFee DLO field **Id** maps to the RegulatoryTransactionFee DMO Object **Id** field.
* The RegulatoryTrxnFee DLO field **ParentRecordId** maps to the RegulatoryTransactionFee DMO Object **ParentRecordId** field.
* The RegulatoryTrxnFee DLO field **Status** maps to the RegulatoryTransactionFee DMO Object **RegulatoryTransactionFeeStatus** field.
* The RegulatoryTrxnFee DLO field **TotalFeeAmount** maps to the RegulatoryTransactionFee DMO Object **TotalFeeAmount** field.
* The RegulatoryTrxnFee DLO field **OwnerId** maps to the RegulatoryTransactionFee DMO Object **OwnerId** field.
* The RegulatoryTrxnFee DLO field **DueAmount** maps to the RegulatoryTransactionFee DMO Object **DueAmount** field.
* The RegulatoryTrxnFee DLO field **Name** maps to the RegulatoryTransactionFee DMO Object **NameInterfaceField** field.
