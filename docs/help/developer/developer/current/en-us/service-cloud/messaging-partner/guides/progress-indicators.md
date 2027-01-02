---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccddaf5034e23a8e5c3439cce0f7c65cea9a3ac78cce05c20c3c06040fee6271
title: Configure Agentforce Service Agent Progress Indicators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/progress-indicators.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/progress-indicators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e77c66ca7db99e6a7c6162292b1931cba719f183727a531bef157f4d353bfab
products:
  - Digital Engagement
---
# Configure Agentforce Service Agent Progress Indicators

To let messaging end users know that an AI agent is actively engaged in their conversation, set up your integration to support the Show Agentforce agent progress indicator setting. Admins can use the setting to turn on progress indicators with loading text and progress animations. These indicators communicate what actions an Agentforce Service agent is taking behind the scenes. Progress indicators rely on platform events for Bring Your Own Channel for Messaging channels. Partners and admins can opt in to them or not, depending on how they plan to use platform event allotments.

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

- [Create a Sample Outbound Flow for Agentforce Service Agents](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-agentforce-service-agent.md)
- [Create the Conversation Channel Definition Record](https://developer.salesforce.com/docs/service/messaging-partner/guide/create-conversationchanneldefinition-record.md)
