---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b964b65f393493c040297a697e6fc19efb78c5335ac6a096e493312373e6029
title: Zero Copy Data Federation Supportability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_byol_data_federation_supportability.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation_supportability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dc700433040943e826826073b1eef91dfe59baecd4eb88cf654a7aebbe5bed8
description: Refer to the list of supported and unsupported features of Data 360 when you use zero copy data federation.
products:
  - Data 360
release: "264"
---
# Zero Copy Data Federation Supportability

Refer to the list of supported and unsupported features of Data 360 when you use zero copy data federation.

## Supported

These features of Data 360 are supported when federating data from external sources.

- Data spaces
- Batch data transforms
- Calculated Insights (Batch)
- Streaming Insights for related objects only
- Identity resolution
- Segmentation
- Activation
- Data Actions
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can't map an external data lake object (DLO) to an Individual or a Lead data model object (DMO) that has a Data Action or Data Share associated with it.
- Batch Predictions in Bring Your Own Model (BYOM)
- Data 360 Related Lists
- Querying external DLO via Data Explorer and Query APIs
- Related lists
- Field enrichments
- Search index
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note To use DMOs in a search index, they must be mapped from external DLOs that have acceleration or caching enabled. You can’t use DMOs that have mappings from a mix of native and external DLOs.

## Not Supported

You can’t use these features of Data 360 when federating data from external sources.

- Extending schema with formula fields or data type changes
- Changes in data types
- Data sharing of external DLOs and DMOs with an external data lake
- Rapid segmentation and activation
- Streaming data transforms
- Near real time identity resolution
- Streaming predictions in BYOM
- Changes to the source table schema (field name changes, capitalization changes)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note At present, zero copydata federation supports a limited set of predicates for creating calculated insights and segments.

#### See Also

- [_Salesforce Help_: BYOL Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&release=264.0.0&type=5 "The Data 360 zero copy data federation is the process of querying data from multiple, physically distinct data sources. This approch allows users to treat disparate systems as a single logical system, called a federation, while maintaining the autonomy of each system. Importantly, data federation avoids duplicating data across system boundaries.")
- [_Salesforce Help_: Data 360 Glossary of Terms](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5 "Learn the definition of terms associated with Data 360.")