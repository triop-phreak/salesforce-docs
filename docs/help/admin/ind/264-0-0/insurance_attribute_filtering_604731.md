---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb862a1605f6ff25208943b9a4c621c74d1542c096f2042732a02a96ed4d125
title: Attribute Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_filtering_604731.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_filtering_604731.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7023835f9adc7b51253e61d4d10f0b7bf0fc9b95aa215ac54e952913d8ec0dab
description: When you create an attribute, you select whether or not it is filterable. This choice impacts how the attribute can be found and used by other parts of Vlocity.
products:
  - Insurance
release: "264"
---
# Attribute Filtering

When you create an attribute, you select whether or not it is filterable. This choice impacts how the attribute can be found and used by other parts of Vlocity.

For both insurance products and health plans, leave Filterable checked to allow the `InsProductService:getRatedProducts` and `InsEnrollmentService:getRatedProducts` services to use this attribute to filter plans to rate and display. If you deselect this option, the services can't use this attribute to filter plans for rating and display.

For small group plans, leave Filterable checked so the Small Group UI (OmniScript) template can use this attribute to filter plans to display. If you deselect this option, the template can't use this attribute to filter plans for display.