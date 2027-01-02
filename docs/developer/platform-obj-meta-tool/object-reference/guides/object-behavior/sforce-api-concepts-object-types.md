---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a15502aec717423aa3122c2b47cc7c377ea51987933d9af6e957c6fe18c9f0f1
title: Salesforce Object Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/object-behavior/sforce-api-concepts-object-types.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-object-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 264d8dd46a7ad9ad62eac9fff372cedc66ccb51a835414492f779129be2110f2
products:
  - Salesforce Platform
---

# Salesforce Object Types

In the Salesforce Platform, an object type used to refer to whether an object was standard or custom. A standard object has a schema determined by Salesforce. A custom object has a schema determined or created by you. However, as the platform has continued to evolve, there are now many more types of objects.

The objects in the table are grouped by how objects are identified and accessed in Salesforce. These include objects that are visible via your org or an API, even if they are used for internal purposes.

| Suffix                    | Object Type                                                                                                                                                                      | Object Group |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| \_\_b                     | Big object                                                                                                                                                                       | High Scale   |
| \_\_c                     | Custom object                                                                                                                                                                    | Common       |
| \_\_ChangeEvent           | [Custom Object Change Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)            | Common       |
| \_\_chn                   | [PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm)                              | Common       |
| \_\_cio                   | Calculated insight object                                                                                                                                                        | High Scale   |
| \_\_dg                    | Data graph                                                                                                                                                                       | High Scale   |
| \_\_DataCategorySelection | [Knowledge\_\_DataCategorySelection](https://developer.salesforce.com/docs/atlas.en-us.knowledge_dev.meta/knowledge_dev/sforce_api_objects_knowledge__datacategoryselection.htm) | Common       |
| \_\_dlm                   | Data Model Object (DMOs used for queries have this extension)                                                                                                                    | High Scale   |
| \_\_dlo                   | Data Lake Object                                                                                                                                                                 | High Scale   |
| \_\_dmo                   | Data Model Object                                                                                                                                                                | High Scale   |
| \_\_dso                   | Data source object                                                                                                                                                               | High Scale   |
| \_\_e                     | Platform event                                                                                                                                                                   | Common       |
| \_\_Feed                  | [Knowledge article feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__feed.htm) or custom object feed  | Common       |
| \_\_hd                    | Historical data                                                                                                                                                                  | Common       |
| \_\_History               | [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&type=5) for custom objects                                               | Common       |
| \_hst                     | A historical field for a custom [report type](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_reporttype.htm?q=__hqr).                             | Common       |
| \_\_ka                    | [Knowledge article](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_Knowledge__ka.htm)                                   | Common       |
| \_\_kav                   | [Knowledge article version](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_Knowledge__kav.htm)                          | Common       |
| \_\_latitude\_\_s         | [Geolocation custom field](https://help.salesforce.com/s/articleView?id=platform.custom_field_geolocate_overview.htm&type=5) with latitude coordinates                           | Common       |
| \_\_longitude\_\_s        | [Geolocation custom field](https://help.salesforce.com/s/articleView?id=platform.custom_field_geolocate_overview.htm&type=5) with longitude coordinates                          | Common       |
| \_\_mdt                   | Custom metadata type                                                                                                                                                             | Common       |
| \_\_pc                    | Custom person account field                                                                                                                                                      | Common       |
| \_\_pr                    | Person account relationship field                                                                                                                                                | Common       |
| \_\_r                     | Custom relationship field as used in a SOQL query to traverse the relationship                                                                                                   | Common       |
| \_\_Share                 | Custom object sharing object                                                                                                                                                     | Common       |
| \_\_Tag                   | Salesforce tags                                                                                                                                                                  | Common       |
| \_\_ViewStat              | KnowledgeArticleViewStat                                                                                                                                                         | Common       |
| \_\_VoteStat              | KnowledgeArticleVoteStat                                                                                                                                                         | Common       |
| \_\_x                     | External object                                                                                                                                                                  | Common       |
| \_\_xo                    | Salesforce-to-Salesforce (S2S) spoke/proxy object                                                                                                                                | Common       |
| ChangeEvent               | [Standard object change event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)          | Common       |
| Feed                      | [Standard object feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)                          | Common       |

## Identifying an Object Type

You can identify an object type by its developer API name. The developer API name is a unique identifier with a standard suffix that indicates the type. You can see platform objects in the Object Manager, along with their suffix. Object Manager shows the object type.

Many different types of Data Cloud objects share the same suffix. To determine the type of a Data Cloud object, view it in Data Cloud [Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&type=5) and filter by the object type.

## Accessing an Object

Access to an object type is determined by the products and features you’re licensed for and relevant user in object permissions. In some cases, you need permissions in multiple clouds to access objects for a feature. For example, you need permission from Data Cloud and your Sales Cloud org to access Data Cloud objects for Data Cloud-powered features in Sales Cloud. The security model for an org is different from the security model of Data Cloud, because objects are stored differently.
