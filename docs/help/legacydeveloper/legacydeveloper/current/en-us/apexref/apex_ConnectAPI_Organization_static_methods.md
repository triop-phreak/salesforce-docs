---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d853ac4bf010091d9dd830a5866dd7192bc371d5a8fb25c46068ea8255808b36
title: Organization Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_Organization_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Organization_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a9525c223f3470a631dd59dcdecba9f290f8cc1e50c238ec2378346c6e5ddd6
description: Access information about an org.These methods are for Organization. All methods are static.Get information about the context user and the org, including which features are enabled.
---
# Organization Class

Access information about an org.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## Organization Methods

These methods are for Organization. All methods are static.

- **[getSettings()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Organization_static_methods.htm#apex_ConnectAPI_Organization_getSettings)**  
    Get information about the context user and the org, including which features are enabled.

### getSettings()

Get information about the context user and the org, including which features are enabled.

#### API Version

28.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.OrganizationSettings getSettings()

#### Return Value

Type: [ConnectApi.OrganizationSettings](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_organization.htm "Org settings.")