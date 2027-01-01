---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 93eb22b640dd569d42567d7749967182fd9b28b79f9c07a42ff35c98394400e4
title: ConnectApi.PardotBusinessUnitContextOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_pardot_business_unit_context_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pardot_business_unit_context_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e15517a77888bcda3003c6f5b4d006b79f0a5f8d2f292e82e54c37937991856
description: Pardot business unit context.
---
# ConnectApi.PardotBusinessUnitContextOutput

Pardot business unit context.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| businessUnits | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PardotBusiness​UnitContextItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pardot_business_unit_context_item.htm "Pardot business unit context item.")\> | List of the Pardot business unit context items that the context user has access to. | 55.0 |
| isSuccess | Boolean | Indicates whether the requested resource was successfully provided. | 55.0 |
| totalBusinessUnits | Integer | Indicates the total number of Pardot business units that the context user has access to. | 55.0 |