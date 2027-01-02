---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1983b2e0e43d9b4cf34624654e685257f7f5d04ecfd0c8f3afee4c60397256b7
title: Make Large Metadata Configuration Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-large-config-changes.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-large-config-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a47e14c085d3cbb6ba4e26cb009571c61b33d09c69bd32dac56805b0d6788cfc
products:
  - Salesforce Platform
---

# Make Large Metadata Configuration Changes

Metadata API is better suited than other APIs for deploying large changes to your Salesforce org.

Metadata API `deploy()` and `retrieve()` calls are file-based and therefore asynchronous. With synchronous commands, large configuration changes require unreasonably long load times. Instead, deploy and retrieve calls begin an asynchronous process that notifies you when it’s complete. Because file-based calls are asynchronous, Metadata API can also handle a queue of deploy requests.

**See Also**

- [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html)
- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html)
