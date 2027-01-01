---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4decb333b93192fb7faee996d4c512077e27b34af4590d56703b0f5e2ca0de1a
title: ConnectApi.ShippingCarrierInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_shipping_carrier.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_shipping_carrier.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84c56f233441c44964426aaf2d4df09e5bad3d52ea39b38c46a202ef270c8d2a
description: Shipping carrier.
---
# ConnectApi.ShippingCarrierInputRepresentation

Shipping carrier.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| externalReference | String | Unique code, reference, or identifier for the shipping carrier used by external systems. | Optional | 63.0 |
| shippingCarrierMethods | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")[ConnectApi.ShippingCarrierMethodInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_shipping_carrier_method.htm "Shipping carrier method external references.") | List of shipping carrier methods. | Required | 63.0 |