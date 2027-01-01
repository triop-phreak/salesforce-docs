---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 86344701e9389b1422f00f28a4c7f241e29e2478ecf72575e711dac50b2e0bbe
title: CdpDataSpace Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_CdpDataSpace_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataSpace_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a812ea5b165ff8e9fdb2a56327f48bbf4947c8d526fd6923feda1bb68244508e
description: Get Data 360 data spaces.These methods are for CdpDataSpace. All methods are static.Get a collection of all data spaces that a user is assigned to.Get a data space by ID or API name.
---
# CdpDataSpace Class

Get Data 360 data spaces.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## CdpDataSpace Methods

These methods are for CdpDataSpace. All methods are static.

- **[getAllDataSpaces(batchSize, offset, orderBy)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataSpace_static_methods.htm#apex_ConnectAPI_CdpDataSpace_getAllDataSpaces_1)**  
    Get a collection of all data spaces that a user is assigned to.
- **[getDataSpace(idOrName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataSpace_static_methods.htm#apex_ConnectAPI_CdpDataSpace_getDataSpace_1)**  
    Get a data space by ID or API name.

### getAllDataSpaces(batchSize, offset, orderBy)

Get a collection of all data spaces that a user is assigned to.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.DataSpaceCollectionRepresentation getAllDataSpaces(Integer batchSize, Integer offset, String orderBy)

#### Parameters

batchSize

Type: Integer

Number of results to return in each response. Values are from 1 through 4999. For example, specify 50 to return 50 results.

offset

Type: Integer

Number of rows to skip before returning results. Must be greater than or equal to 0. For example, specify 0 to skip no rows.

orderBy

Type: String

Sort order for the result set. Results are ordered by ID. Specify id to order results in ascending order. Specify id desc to order results in descending order.

#### Return Value

Type: [ConnectApi.DataSpaceCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_space_collection.htm "Represents a collection of all data spaces that a user is assigned to.")

### getDataSpace(idOrName)

Get a data space by ID or API name.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.DataSpaceInfoRepresentation getDataSpace(String idOrName)

#### Parameters

idOrName

Type: String

ID or API name of the data space.

#### Return Value

Type: [ConnectApi.DataSpaceInfoRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_space_info.htm "Represents a data space.")