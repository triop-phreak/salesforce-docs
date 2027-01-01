---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf78a28775c29c6e26748373f756c81b9cd746ef33d962d94a5523b981de24a
title: Data Federation, Ingestion, and Modeling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_ingestion_and_modeling.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion_and_modeling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8107b09d0e53a15922e323789f14cc1f2c324c9c4c78ae8c203584dcf0358fd8
description: Data federation and data ingestion bring data from external data sources into Data 360. Data modeling is the next important phase to process data in Data 360.
products:
  - Data 360
release: "264"
---
# Data Federation, Ingestion, and Modeling

Data federation and data ingestion bring data from external data sources into Data 360. Data modeling is the next important phase to process data in Data 360.

Data federation in Data 360 allows you to set up connectivity with external data sources and consume data without copying it into Data 360. You create and deploy a data stream that in turn creates an external data lake object (DLO). The DLO acts as a reference, and points to the data physically stored in an external data source.

In data ingestion, data from a data source is brought in as is, meaning that fields and their data types are imported without transformation. You create a data stream to bring in the data into Data 360. Data ingested by all data streams is written to data lake objects (DLOs).

During data modeling, the preserved source schemas are harmonized into standard or customizable data models. The data models are based on [Customer 360 Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_c360datamodel.htm&release=264.0.0&type=5 "The Customer 360 Data Model reduces the complexities of integrating data across cloud applications by providing standardized data guidelines. Extend the data model to create data lakes, generate analytics, train machine-learning models, build a single view of the customer, and more.") that describes the data with well-defined standardized data guidelines. In this phase, connections are created between related data brought from disparate sources by mapping DLOs to data model objects (DMOs). A DMO is a grouping of data created from data streams, insights, and other data sources.

- **[Zero Copy Data Federation Supportability](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation_supportability.htm&release=264.0.0&type=5)**  
    Refer to the list of supported and unsupported features of Data 360 when you use zero copy data federation.