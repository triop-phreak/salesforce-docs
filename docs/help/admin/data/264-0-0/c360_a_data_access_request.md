---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d17504b43587f6ceff6e8a565c9bbc507feb368b29f422eae9b88998dd4e07a9
title: Requesting Data Access and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_access_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ff2cfa94cbdf7aeb1897b8049b2a129f47fcd3fad9ffe38001dc517ed6ee9fa
description: Learn more about how to submit Data Access and Export requests in Data 360.
products:
  - Data 360
release: "264"
---
# Requesting Data Access and Export

Learn more about how to submit Data Access and Export requests in Data 360.

You can submit Data Access and Export requests for Individual profiles in Data 360. Submit all requests using the Consent API.

Data Access and Export requests triggers the export of all data stored within Data 360 for the specified Individual profiles. This export is published as a CSV file to your defined Amazon S3 bucket within 15 days.

#### See Also

- [_Salesforce Help_: Data Access and Export for Data 360](https://help.salesforce.com/s/articleView?id=xcloud.data_portability_c360_audiences.htm&type=5&language=en_US)
- [_Salesforce Developer_: Use the Consent API with Data 360](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent_cdp_params.htm)