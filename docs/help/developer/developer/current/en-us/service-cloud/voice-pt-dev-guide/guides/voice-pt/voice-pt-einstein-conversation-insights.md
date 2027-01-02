---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105b7295475b8ad2256a2c31b701cc02aa7d5abaff427113c00cb6f9caa37371
title: Einstein Conversation Insights (Call Coaching)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-einstein-conversation-insights.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-einstein-conversation-insights.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 742d32246ba6051dff6340fe3e568fd6ae631327b89a7e821ebc3a6122b4a304
products:
  - Service Cloud Voice
---

# Einstein Conversation Insights (Call Coaching)

Provide support for Einstein Conversation Insights to Salesforce Voice reps.

In order to support Einstein Conversation Insights (ECI) for customers, vendors must perform several steps.

ECI is available in Performance and Unlimited Editions, and as an add-on in Enterprise Edition. Please reach out to your Salesforce account executive if you require one of these orgs to test your ECI integration.

For more information about setting up ECI, see [Set Up Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup.htm&type=5) in Salesforce Help.

1.  Turn on this feature in the [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) object by specifying the `einsteinConversationInsightsSupported` value to `true`. This value creates an entry in the General Settings section of Conversation Insights, which the admin can choose to toggle on or off.

    ![Einstein conversation insights](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_einstein_insights.png)

2.  Implement [`service_cloud_voice.RecordingMediaProvider`](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md) in the Apex class. The method `getSignedUrls` is called by Salesforce with named credentials (if set up for the org) and a list of vendor call keys. The named credentials can be used to make a call out to the partner system for authentication. The partner has to return a signed URL for each vendor call key (or an error) that is valid for at least five minutes. Salesforce then uses this signed URL to download the recording file for that particular voice call and analyze it. The signed URL must match these regex expressions. For AWS: `https://[a-z\d\.-]*s3[a-z\d\.-]*amazonaws\.com\S*\.(?P<file_extension>wav|mp3|flac|mp4|m4a)`. For Google Cloud: `https://storage.googleapis.com/[a-z\d\.-]*/\S*\.(?P<file_extension>wav|mp3|flac|mp4|m4a)`.

**See Also**

- [Set Up Salesforce Voice with Partner Telephony in Your Org](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-svc-org.md)
