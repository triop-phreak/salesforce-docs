---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e9b204f5119830b70da918c89eead47c85270923e6e278c47124015371463be
title: Enable Bring Your Own Channel for Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/messaging-partner-setup.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/messaging-partner-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d678e37502bd7758d5b4ea21e6ffaa63366feb19959ed7e5dec2cb63cbb5cb87
products:
  - Digital Engagement
---
# Enable Bring Your Own Channel for Messaging

As a Messaging partner, enable Bring Your Own Channel for Messaging by creating and packaging all the metadata needed for Salesforce admins to set up and configure Bring Your Own Channel for Messaging. The steps to enable Bring Your Own Channel for Messaging include creating a Dev Hub org and registering a namespace, then creating an OAuth-enabled Interaction Service external client app, a custom platform event, and ConversationVendorInfo and ConversationChannelDefinition records. The entire package is uploaded to AppExchange for Salesforce admins to download and install in their orgs.

Before you continue, complete the requirements to [prepare your environment](https://developer.salesforce.com/docs/service/messaging-partner/guide/introduction.md).

**tip:** To create your own integration instead of packaging one for download on AppExchange, follow the steps in [Create Your Own Messaging Provider Integration](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-your-own-integration.md).
