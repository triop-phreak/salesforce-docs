---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 332a78281d04858913e9f0cd2de5aa0e54371e63f97ed3406d3e88b5398894d6
title: Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_limitations_for_multiroot_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_limitations_for_multiroot_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0279ed9eeedab45f0239888168c1497c457375b1246700ce572a09f73d141296
description: Here are some things to keep in mind about multiroot policies.
products:
  - Insurance
release: "264"
---
# Considerations and Limitations

Here are some things to keep in mind about multiroot policies.

- Ensure that each product within a multiroot parent policy is ‌unique with a unique product code.
- To calculate rollup term amounts for a multiroot quote, make sure that the product Term field is configured with a value. Alternatively, you can also input the value by using the Term\_\_c field in the input JSON of the InsQuoteService:createUpdateQuote service.
- Enter the effective date in the specified date format.
- Enter the values for the additionalFields option in JSON format.
- You can’t configure the payment schedule for multiroot policies.
- Multiroot services don’t provide transaction breakdown data.
- Multiroot policies don’t support cancellation, reinstatement, renewal, and out-of-service-endorsement transactions.