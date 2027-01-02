---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2aa6ac2c81e7b93c83271190a3357c785e525904f0343d959721b7bc190b201
title: Test the Interaction Service APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/test-apis.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/test-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e9039bf9d7284bdf73ccb5de954add38bd0be26a25c816a12ae1e43e14191f4
products:
  - Digital Engagement
---
# Test the Interaction Service APIs

To verify that your Bring Your Own Channel for Messaging managed package was successfully created, set up the interactive Inbound/Outbound Message Demo app and test the inbound message requests. Before distributing your managed package, develop and test your own connector using the demo connector as a reference.

1. Clone the [https://github.com/salesforce-misc/byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector/) GitHub repo.
2. To configure the `.env` file and start the demo app, follow the instructions in the `README.md` file.
3. To test the inbound message requests, follow the instructions in the [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html) guide to set up your environment and send sample API requests.
4. After developing your own connector with the demo connector as a reference, test inbound message requests with Interaction Service API.

**See Also**

- _GitHub Repo_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
