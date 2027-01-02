---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d472f5f2c0f31110b558307dce06aeddac10b2e47331122fc64a0f5b07cb26a7
title: Customize Your Implementation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-customize-impl.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-customize-impl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef3333880471737d3e0f0dd30f3f740d10544524332f3ffbf95165311e528694
products:
  - Service Cloud Voice
---



# Customize Your Implementation

Use this information to customize the setup and add vendor value to your implementation.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Provision Contact Center Keys Automatically](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-key-provisioning.md)**


    When a contact center is created and connected with the partner telephony system, the public key for the contact center can be provisioned automatically with an Apex call to the partner system.

- **[Add a Partner Settings UI to Omni-Channel](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-partner-settings-ui.md)**


    Partners can launch a Lightning component from the Omni-Channel widget with their own additional settings. This Lightning component is shown in the Additional Settings section along with other common rep settings.

- **[Configure Multiple Connector URLs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiurl.md)**


    You can add multiple connector URLs and the corresponding login URLs in the managed package. The admin can select a connector URL during contact center creation or from the contact center details page.

- **[Customize Error Messages](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-custom-messages.md)**


    Improve rep efficiency by displaying custom error messages in the Omni-Channel utility whenever a telephony action fails. By default, generic labels are displayed.

- **[Communicating with Lightning Components](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-communicating-with-lc.md)**


    If you set up Salesforce Voice with Partner Telephony, enable communication between the Lightning components and your telephony system. You can do this by creating a Lightning Message Service (LMS) bridge and/or configuring the Salesforce Voice Toolkit APIs.
