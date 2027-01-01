---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89fe5e560138cc5d8ff8145b43ba1af1c26f341fb117dfcd51109aef8892a120
title: Requesting Restriction of Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_restrict_processing_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_restrict_processing_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ffeec54d6635b31451ecd9100583b0535ab1ed67c87d43b087308899cb75193
description: Learn more about how to submit Restriction of Processing requests in Data 360.
products:
  - Data 360
release: "264"
---
# Requesting Restriction of Processing

Learn more about how to submit Restriction of Processing requests in Data 360.

You can submit Restriction of Processing requests for Individual and Unified Individual profiles in Data 360. All requests must be submitted using the [Consent API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent_cdp_params.htm).

Restriction of Processing requests restrict all data processing for the specified Individual and Unified Individual profiles within 24 hours.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note It can take up to 90 days to process your request. In the interim, some records submitted for deletion remain visible.

Carefully consider consumer rights and expectations when building segments based on objects other than Individual and Unified Individual.

Submit any Restriction of Processing requests in all connected systems and Salesforce clouds.

#### See Also

- [_Salesforce Help_: Consent Management for Data 360](https://help.salesforce.com/s/articleView?id=xcloud.consent_management_c360_audiences.htm&type=5&language=en_US)
- [_Salesforce Developer_: Use the Consent API with Data 360](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent_cdp_params.htm)