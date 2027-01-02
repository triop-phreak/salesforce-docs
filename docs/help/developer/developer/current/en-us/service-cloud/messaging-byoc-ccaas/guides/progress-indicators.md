---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3c1b97faf5eb32011956263a27fab66e8bfbaaf9732594ff8ac7a1628a137b8
title: Configure Agentforce Service Agent Progress Indicators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/progress-indicators.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/progress-indicators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8bdf55dd4e3b5830502c698e2c70f97f8fe524dd58f9022de6fc964c0f73e97
products:
  - Digital Engagement
---
# Configure Agentforce Service Agent Progress Indicators

To let messaging end users know that an AI agent is actively engaged in their conversation, set up your integration to support the Show Agentforce agent progress indicator setting. Admins can use the setting to turn on progress indicators with loading text and progress animations. These indicators communicate what actions an Agentforce Service agent is taking behind the scenes. Progress indicators rely on platform events for Bring Your Own Channel for CCaaS Messaging channels. Partners and admins can opt in to them or not, depending on how they plan to use platform event allotments.

To make the **Show Agentforce agent progress indicator** setting visible to admins on a channel’s Messaging Settings page or to hide this setting, set the `EventCapabilitiesIsProgressIndicatorOptExposed` field on the ConversationChannelDefinition record.

- Set this to `true` to permit the Salesforce admin to opt in to progress indicators for AI agents.
- Set this to `false` to disable progress indicators and hide the setting from the Salesforce admin in the Messaging Settings. Default is `false`.

In addition to setting the field value in the ConversationChannelDefinition record, call the Interaction Service Register Capabilities API (`PATCH /api/v1/capabilities`) to specify that your integration supports progress indicators. We recommend invoking the API only one time, on load of your middleware or connector. `messageTypeCapabilities` is a mandatory field and should be specified when registering progress indicators.

Here’s an example payload.

```JSON
{
  "capabilities": {
    "appType": "custom",
    "channelCapabilities": [
    {
      "channelType": "custom",
      "customIntegration": {
        "customIntegrationType": "CustomChannelIntegration",
        "integrationNamespace": "testdot",
        "conversationChannelDefinitionDevName": "CCaaSDot_ChannelDefinition1"
      },
      "messageTypeCapabilities": [
        {
          "messageType": "StaticContentMessage",
          "formatTypeCapabilities": [
            {
              "formatType": "Links"
            }
          ]
        }
      ],
      "progressIndicatorTypeCapabilities": [
        {
          "progressIndicatorType": "ProgressUpdateIndicator",
          "formatTypeCapabilities": [
            {
              "formatType": "Text"
            }
          ]
        }
      ]
    }
  ]
 }
}
```

When a Salesforce admin selects **Show Agentforce agent progress indicator**, it takes up to an hour for these progress indicators to show up in a conversation between an AI agent and an end-user.


**See Also**

- [Create a Sample Outbound Flow for Agentforce Service Agents](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/create-agentforce-service-agent.md)
- [Create the Conversation Channel Definition Record](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/create-conversationchanneldefinition-record.md)
