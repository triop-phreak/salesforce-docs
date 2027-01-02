---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45e10136c2327847a02237c5c8c2c2aa0db486e82b408061f1177285f4d2002d
title: PersonalizationRecommender DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-personalizationrecommender_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-personalizationrecommender_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a71c5baf0919740a4b192db3bfbe321a2ef879a2498a016e21c8e4972085f448
products:
  - Data 360
---
# PersonalizationRecommender DLO Mappings

The PersonalizationRecommender object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PersonalizationRecommender](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonalizationRecommender_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Personalizer DMO Object
The PersonalizationRecommender DLO is mapped to the [Personalizer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-personalizerdmo-dmo.md).


![Mapping diagram for PersonalizationRecommender DLO to Personalizer DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonalizationRecommender_to_PersonalizerDmo_def_v2.svg '{"class": "image-lg"}')
* The PersonalizationRecommender DLO field **Name** maps to the Personalizer DMO Object **NameInterfaceField** field.
* The PersonalizationRecommender DLO field **CreatedDate** maps to the Personalizer DMO Object **CreatedDate** field.
* The PersonalizationRecommender DLO field **Id** maps to the Personalizer DMO Object **Id** field.
* The PersonalizationRecommender DLO field **ItemDataGraphId** maps to the Personalizer DMO Object **CatalogDataGraph** field.
* The PersonalizationRecommender DLO field **DataSource** maps to the Personalizer DMO Object **DataSourceId** field.
* The PersonalizationRecommender DLO field **DataSourceObject** maps to the Personalizer DMO Object **DataSourceObjectId** field.
* The PersonalizationRecommender DLO field **LastModifiedDate** maps to the Personalizer DMO Object **LastModifiedDate** field.
* The PersonalizationRecommender DLO field **Status** maps to the Personalizer DMO Object **PersonalizerTrainingStatus** field.
* The PersonalizationRecommender DLO field **ContentObjectId** maps to the Personalizer DMO Object **ContentObjectName** field.
* The PersonalizationRecommender DLO field **Description** maps to the Personalizer DMO Object **Description** field.
* The PersonalizationRecommender DLO field **Goal** maps to the Personalizer DMO Object **Goal** field.
* The PersonalizationRecommender DLO field **LastRefresh** maps to the Personalizer DMO Object **LastRefreshDateTime** field.
* The PersonalizationRecommender DLO field **LastSuccessfulRefresh** maps to the Personalizer DMO Object **LastSuccessfulRefreshDateTime** field.
* The PersonalizationRecommender DLO field **LatestRefreshedStatus** maps to the Personalizer DMO Object **LastRefreshStatus** field.
* The PersonalizationRecommender DLO field **ProfileDataGraphId** maps to the Personalizer DMO Object **ProfileDataGraphId** field.
