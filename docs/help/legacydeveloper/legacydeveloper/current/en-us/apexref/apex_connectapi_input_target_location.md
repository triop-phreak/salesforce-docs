---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6a0ba3ea5f1639ed980558392bfbd23103ff79cfca82d72f95f776d3c7519e8c
title: ConnectApi.TargetLocationInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_target_location.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_target_location.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 568f9e3307bd90d0b3e1d75d0884529295bacafc2566732451d2d543c9d582d2
description: A set of inventory locations that together can fulfill an order.
---
# ConnectApi.TargetLocationInputRepresentation

A set of inventory locations that together can fulfill an order.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| locations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​LocationInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_location.htm "Inventory location data used to calculate shipping distance.")\> | A list of locations with information about their country and postal codes. | Required | 51.0 |