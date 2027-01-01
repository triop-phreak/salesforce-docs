---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f35ac385835a0e2b1f1be8d269302dbf24df06ad4b93d54278b035e68722357a
title: Create Contact Center with Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_cc_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_cc_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bae30a83acce19d075aadc22d7d7d2e069c0568684ace5cad4954823efc7f30
description: You can also use metadata API to create a contact center.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Contact Center with Metadata API

You can also use metadata API to create a contact center.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

1. Generate the CallCenter metadata. An example is available in [GitHub](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas). You must add correct values for the AWS artifacts. Otherwise, the related functionality doesn’t work in Salesforce UI.
2. Create a package.xml file. An example is available in [GitHub](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas).
3. Create an archive zip containing the CallCenter metadata file, and a package.xml file.
4. To upload the zip file for creating the contact center in Salesforce, use your preferred method to access Metadata API. See [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_types_list.htm).