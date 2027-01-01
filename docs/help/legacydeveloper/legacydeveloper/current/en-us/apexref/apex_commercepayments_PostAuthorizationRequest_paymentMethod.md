---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d4773f4502e3c92479af6ad98a2d8913c9fa4460dac1c02de119324b3e0b9fc4
title: paymentMethod
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_commercepayments_PostAuthorizationRequest_paymentMethod.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_commercepayments_PostAuthorizationRequest_paymentMethod.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97ae50e18573ef9f35e7dd0b1a39ca6799b40754e0df2f3150f5b7b44ea88534
description: The payment method used to process the postauthorization request.
---
# paymentMethod

The payment method used to process the postauthorization request.

## Signature

global PostAuthApiPaymentMethodRequest paymentMethod {get; set;}

## Property Value

Type: [AuthApiPaymentMethodRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_AuthApiPaymentMethodRequest.htm#apex_class_commercepayments_AuthApiPaymentMethodRequest "Sends information about a payment method to a gateway adapter during an authorization service call.")