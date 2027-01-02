---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50b72751808fe72161fd491fe972e1036983bb8b2860fcad2702a9d428e8e158
title: SvcCatalogRequest DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-svccatalogrequest_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-svccatalogrequest_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 081ffb9fd981b75d50b4e78d06d774789fb958a4602df1252cd27a7aad482ce1
products:
  - Data 360
---
# SvcCatalogRequest DLO Mappings

The SvcCatalogRequest object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SvcCatalogRequest](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SvcCatalogRequest_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ServiceRequest DMO Object
The SvcCatalogRequest DLO is mapped to the [ServiceRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-servicerequestdmo-dmo.md).


![Mapping diagram for SvcCatalogRequest DLO to ServiceRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SvcCatalogRequest_to_ServiceRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The SvcCatalogRequest DLO field **DataSource** maps to the ServiceRequest DMO Object **DataSourceId** field.
* The SvcCatalogRequest DLO field **CreatedDate** maps to the ServiceRequest DMO Object **CreatedDate** field.
* The SvcCatalogRequest DLO field **SubmitterId** maps to the ServiceRequest DMO Object **SubmitterId** field.
* The SvcCatalogRequest DLO field **SvcCatalogItemDefinitionId** maps to the ServiceRequest DMO Object **ServiceProcessDefinitionId** field.
* The SvcCatalogRequest DLO field **Id** maps to the ServiceRequest DMO Object **Id** field.
* The SvcCatalogRequest DLO field **ClosedDate** maps to the ServiceRequest DMO Object **ClosedDateTime** field.
* The SvcCatalogRequest DLO field **IsClosed** maps to the ServiceRequest DMO Object **IsClosed** field.
* The SvcCatalogRequest DLO field **DataSourceObject** maps to the ServiceRequest DMO Object **DataSourceObjectId** field.
* The SvcCatalogRequest DLO field **Name** maps to the ServiceRequest DMO Object **NameInterfaceField** field.
