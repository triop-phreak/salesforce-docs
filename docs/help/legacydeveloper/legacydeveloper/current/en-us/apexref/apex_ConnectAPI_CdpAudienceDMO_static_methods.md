---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f4733f6e6841b23d57caff9ccb48f258bcbc9b6a583cad8b324ebb789793eb83
title: CdpAudienceDMO Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_CdpAudienceDMO_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpAudienceDMO_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb276b1e3625fa9587e6dabc0119a522ca9cdd974d0fb6d84a0ad03188331cbe
description: Get activation records from Data 360 Audience Data Model Objects (DMOs).These methods are for CdpAudienceDMO. All methods are static.Get a list of all activation records from Audience Data Model Objects (DMOs).
---
# CdpAudienceDMO Class

Get activation records from Data 360 Audience Data Model Objects (DMOs).

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## CdpAudienceDMO Methods

These methods are for CdpAudienceDMO. All methods are static.

- **[getActivationData(activationId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpAudienceDMO_static_methods.htm#apex_ConnectAPI_CdpAudienceDMO_getActivationData_1)**  
    Get a list of all activation records from Audience Data Model Objects (DMOs).

### getActivationData(activationId)

Get a list of all activation records from Audience Data Model Objects (DMOs).

#### API Version

60.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.AudienceDMOCollection getActivationData(String activationId)

#### Parameters

activationId

Type: String

The unique identifier (ID) or developer name of a specific activation target.

#### Return Value

Type: [ConnectApi.AudienceDMOCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_d_m_o_collection.htm "Represents a collection of Audience Data Model Object (DMO) records.")