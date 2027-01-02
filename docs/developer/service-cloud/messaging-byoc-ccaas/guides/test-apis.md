---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 097d9f9d1023e8730ad02817583bef95af7dcf9ddea56b816cfcfa32b0c32453
title: Test the APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/test-apis.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/test-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 888258991765b57e38918c38080148bef7b773fa7b234199463e6ad8f2453994
products:
  - Digital Engagement
---
# Test the APIs

Test the inbound message requests, the AgentWork requests for different capacity paths, and rep status syncing. Before distributing your managed package, develop and test your own connector using the demo connector as a reference.

1. Clone the [https://github.com/salesforce-misc/byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector) GitHub repo.
2. To configure the `.env` file and start the demo app, follow the instructions in the `README.md` file.
3. To test the inbound message requests and rep status syncing, follow the instructions in the [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html) guide to set up your environment and send sample API requests.
4. After developing your own connector with the demo connector as a reference, test inbound message requests with Interaction Service API.

**note:** In the SCRT framework, the Interaction Service will be in read-only mode during org migrations. If you send a request during an org migration, the following message appears: “The service is in read-only mode because an org migration is in progress. Try again later.”

**See Also**

- _GitHub Repo_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
