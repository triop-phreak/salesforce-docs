---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ae6d4945734bb0aaf464d8a1c431689f0c62a5f32a32adc0b60017ec424361d
title: CareTaxonomy DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-caretaxonomy_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-caretaxonomy_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef402b1ec4b6874771c7d97247cd377ca79be84c6d1d117c84f7f3410503d362
products:
  - Data 360
---
# CareTaxonomy DLO Mappings

The CareTaxonomy object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareTaxonomy](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareTaxonomy_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the HealthcareTaxonomy DMO Object
The CareTaxonomy DLO is mapped to the [HealthcareTaxonomy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-healthcaretaxonomydmo-dmo.md).


![Mapping diagram for CareTaxonomy DLO to HealthcareTaxonomy DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareTaxonomy_to_HealthcareTaxonomyDmo_def_v3.svg '{"class": "image-lg"}')
* The CareTaxonomy DLO field **DataSource** maps to the HealthcareTaxonomy DMO Object **DataSourceId** field.
* The CareTaxonomy DLO field **DataSourceObject** maps to the HealthcareTaxonomy DMO Object **DataSourceObjectId** field.
* The CareTaxonomy DLO field **Description** maps to the HealthcareTaxonomy DMO Object **Description** field.
* The CareTaxonomy DLO field **Id** maps to the HealthcareTaxonomy DMO Object **Id** field.
* The CareTaxonomy DLO field **Is_Active** maps to the HealthcareTaxonomy DMO Object **IsActive** field.
* The CareTaxonomy DLO field **Name** maps to the HealthcareTaxonomy DMO Object **NameInterfaceField** field.
* The CareTaxonomy DLO field **TaxonomyCode** maps to the HealthcareTaxonomy DMO Object **TaxonomyCode** field.
* The CareTaxonomy DLO field **TaxonomyType** maps to the HealthcareTaxonomy DMO Object **TaxonomyType** field.
