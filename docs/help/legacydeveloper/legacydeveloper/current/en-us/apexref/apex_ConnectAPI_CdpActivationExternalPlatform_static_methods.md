---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 21e1f0ca229065c4ea5c7bfc95fde6e60d1910a8e2278fb03187e663eff2a5be
title: CdpActivationExternalPlatform Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_CdpActivationExternalPlatform_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationExternalPlatform_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0580e1b8ab1073e7087685679818e8bc899e36fb513de6b86e1ecc0ad2434a7
description: Get Data 360 activation external platforms.These methods are for CdpActivationExternalPlatform. All methods are static.Get a list of all activation external platforms.Get a paginated list of activation external platforms. Repeat the call for additional external platform results.
---
# CdpActivationExternalPlatform Class

Get Data 360 activation external platforms.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## CdpActivationExternalPlatform Methods

These methods are for CdpActivationExternalPlatform. All methods are static.

- **[getActivationExternalPlatforms()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationExternalPlatform_static_methods.htm#apex_ConnectAPI_CdpActivationExternalPlatform_getActivationExternalPlatforms_1)**  
    Get a list of all activation external platforms.
- **[getActivationExternalPlatformsPaginated(limit, offset, orderBy)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpActivationExternalPlatform_static_methods.htm#apex_ConnectAPI_CdpActivationExternalPlatform_getActivationExternalPlatformsPaginated_2)**  
    Get a paginated list of activation external platforms. Repeat the call for additional external platform results.

### getActivationExternalPlatforms()

Get a list of all activation external platforms.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.ActivationExternalPlatformCollection getActivationExternalPlatforms()

#### Return Value

Type: [ConnectApi.ActivationExternalPlatformCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_external_platform_collection.htm "Represents a collection of activation external platforms.")

### getActivationExternalPlatformsPaginated(limit, offset, orderBy)

Get a paginated list of activation external platforms. Repeat the call for additional external platform results.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.ActivationExternalPlatformCollection getActivationExternalPlatformsPaginated(Integer limit, Integer offset, String orderBy)

#### Parameters

limit

Type: Integer

Maximum number of external platform to return. Valid values are from 1 to 20.

offset

Type: Integer

Number of external platforms to skip before returning the first result. The value must be greater than or equal to 0.

orderBy

Type: String

Order in which to sort the results based on the createdDate field. Specify the field name followed by asc for ascending order or desc for descending order. If you specify only the field name, results are sorted in ascending order. For example, createdDate asc and createdDate yield the same results.

#### Return Value

Type: [ConnectApi.ActivationExternalPlatformCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_external_platform_collection.htm "Represents a collection of activation external platforms.")