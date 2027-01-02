---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3da0c6f0947feeb8c096273a6d03debfb20f1e6ea7bfbbae37a26fef22595ddc
title: Test the Interaction Service APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byob/guides/test-byob-apis.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byob/guide/test-byob-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e489134493be79804123ef3892f714efac0f682f5f16ac98c8a2b50da04c7e3
products:
  - Digital Engagement
---
# Test the Interaction Service APIs

After you set up the [Bring Your Own Bot (BYOB) demo connector](https://developer.salesforce.com/docs/service/messaging-byob/guide/set-up-byob-demo-connector.md), use it to validate your end-to-end integration with the Interaction Service.

The BYOB demo connector provides comprehensive testing capabilities for validating your integration. You can:

- Simulate inbound messages from end users to your external bot.
- Observe bot agent work creation and routing to the configured queue.
- Choose to accept or decline the bot agent work request.
- After accepting agent work, send messages on behalf of the bot to test the complete conversation flow and verify message delivery through your External Conversation Participant integration.

The demo connector helps you validate that your External Conversation Participant Integration Definition is correctly configured and tests the connection between your external bot and Salesforce Conversation APIs.

**See Also**

- _GitHub Repo_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
