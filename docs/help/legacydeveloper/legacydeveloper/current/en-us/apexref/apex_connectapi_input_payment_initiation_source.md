---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d8ede33e53b2f99aa55716148bebc1ed4404baf1462be6b29d550e789f334295
title: ConnectApi.PaymentInitiationSourceInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_payment_initiation_source.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_initiation_source.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c0dcebe818f56c0cc0bdf8bc643aa8713de328451338e460371330f43385d05
description: Payment initiation source input representation.
---
# ConnectApi.PaymentInitiationSourceInputRepresentation

Payment initiation source input representation.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| application | [ConnectApi.​Application](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ApplicationEnum) | Application that initiated this payment, such as Revenue Lifecycle Management (RLM). | Optional | 63.0 |
| channel | String | Channel that submitted the payment. | Optional | 63.0 |
| customFields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | Map containing custom field names and their corresponding IDs. | Optional | 63.0 |
| process | String | Process or component of the application that submitted the payment, such as the Billing component of RLM. | Optional | 63.0 |
| standard​References | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | Map of standard reference fields and their corresponding IDs. | Optional | 63.0 |