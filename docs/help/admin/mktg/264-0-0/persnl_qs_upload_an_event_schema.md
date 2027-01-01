---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5e015f8950925bd7911a0e7796f78b3dba6431b9410707baa1408a492b613ef
title: Upload an Event Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_upload_an_event_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_upload_an_event_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f6cff4a371d04f1f364f800592ac718fe22da2acfac9f30be48e07481449bc
description: When you set up a website connector to send event data to Data 360, you must upload a schema file in JSON format that outlines the structure of the event data that you’re tracking.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Upload an Event Schema

When you set up a website connector to send event data to Data 360, you must upload a schema file in JSON format that outlines the structure of the event data that you’re tracking.

We suggest using the recommended schema, but you can choose to upload your own custom schema. After the schema is available, each interaction type appears as an object with corresponding attributes.

1. [Download the recommended schema file](https://cdn.c360a.salesforce.com/cdp/schemas/250/web-connector-schema.json?_ga=2.261884045.1203414502.1751986042-2143803484.1751466575) or use your own custom schema file.
2. Open Data Cloud Setup.
3. Search and select **Websites & Mobile Apps**.
4. Open the connection for which you want to upload a schema and find the Schema section
5. Click **Upload Schema**.
6. After confirming that all events and their associated fields are populated correctly, save your work.

After you upload the schema, examine it for accuracy.

#### See Also

- [Upload Your Event Schema](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#upload-your-event-schema)