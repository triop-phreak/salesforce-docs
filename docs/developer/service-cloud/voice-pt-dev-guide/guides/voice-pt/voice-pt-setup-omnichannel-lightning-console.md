---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7e86e109135e1a7193abf52310027045c6ec8f9c67723f1b8c4b71f2d214d98
title: Set Up Omni-Channel and a Lightning Console App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-setup-omnichannel-lightning-console.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-omnichannel-lightning-console.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88caf6ff439b31a38adbd645f8b8ff9ac50044600dd5dc92681c224bc7a82981
products:
  - Service Cloud Voice
---



# Set Up Omni-Channel and a Lightning Console App

Salesforce Voice uses Omni-Channel to send calls to reps in your Lightning console app. Reps use the Phone tab in the Omni-Channel utility to accept or decline calls and use other call controls.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).


To get started, assign the automatically generated custom permission, which contains the service presence status set to reps. Then create a Lightning console app and add the Omni-Channel utility to the app.

1.  Assign Partner Telephony Permission Set to reps.

    There’s an automatically generated permission set with the label “Partner Telephony Permission Set.” This permission set contains an automatically generated Service Presence Status called “Available for Voice.” Assign the reps in the contact center to this permission set.

2.  Create a Lightning console app.


    1.  From Setup in Lightning Experience, enter `App Manager` in the Quick Find box, then select **App Manager**.

    2.  Click **New Lightning App**.

    3.  For **Name**, enter a name such as `Contact Center`.

    4.  The **Developer Name** is automatically filled. Click **Next**.

    5.  In the App Options settings, select **Console navigation**. Click **Next**.

    6.  In the Utility Bar settings page, click **Add Utility Item**.

    7.  To add Omni-Channel to the utility bar in the console footer, select  **Omni-Channel**.

    8.  After you add Omni-Channel to the utility bar, the Omni-Channel utility item properties are displayed. Leave them as is and click **Next**.

    9.  Add Voice Calls as a navigation item in the console.

    10. Click **Save & Finish**.


