---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c798098874386e5e13288cd42f1dcc1d2a18a73299ed1e1ac2c83aa2d8f9139
title: Create or Update Your Contact Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_ac_update_contact_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_ac_update_contact_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 284ae2a0b21195a27e18267f4ec76ef8d34991399c134659789b9ec5efd2ab47
description: Sample contact flows are available in GitHub.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create or Update Your Contact Flows

Sample contact flows are available in GitHub.

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

1. Download the required flows from [GitHub](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas).
2. Import the flows into your Amazon Connect instance.
3. Update the required the Lambda functions in the different blocks of the contact flow. See [Amazon Documentation](https://docs.aws.amazon.com/connect/latest/adminguide/connect-contact-flows.html).