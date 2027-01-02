---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ba74ad7e1caa602455018945d891c24f106b51dd6e859053ac0ef88b517c0b3
title: Add Contact Center Channels to Enable Routing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-automated-phone-list.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-automated-phone-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b68a92cbfe8825adc28e42cce9276b872005695e21c6ab94635a360015e38963
products:
  - Service Cloud Voice
---

# Add Contact Center Channels to Enable Routing

Create a phone channel to let customers configure call routing for voice calls and to determine when to create an End User record. After creating a phone channel, you can set up a caller ID tool to create or reuse an End User record. You can also choose whether to associate the End User record with the number dialed.

Contact center channels can be added from the contact center details page. From Setup, enter `Partner Telephony` in the Quick Find box, then select **Partner Telephony Contact Centers**. Select your contact center and then scroll to the **Contact Center Channels** section. Click **Add**.

![Add contact center channel](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_add_contact_center_channel.png)

Partners can automate the phone number selection by providing the phone number list through an Apex implementation. Otherwise, the phone input box displays a text box where the rep can manually enter the phone number.

![Contact center channel and routing](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_channel_and_routing.png)

Partners can turn on the capability `CapabilitiesSupportsPartnerPhoneNumbers` in [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) and implement the `service_cloud_voice.PhoneNumberProvider` interface in their [Apex class](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md) as shown in the following code sample.

```apex
public service_cloud_voice.PhoneNumberResponse listPhoneNumbers(service_cloud_voice.PhoneNumberRequest phoneNumberRequest) {
  List<service_cloud_voice.PhoneNumberInfo> phoneNumberInfos = new List<service_cloud_voice.PhoneNumberInfo>();
  phoneNumberInfos.add(new service_cloud_voice.PhoneNumberInfo('+12018867861',  'US',  'TOLL_FREE',  '12018867861'));
  phoneNumberInfos.add(new service_cloud_voice.PhoneNumberInfo('+11019987861',  'US',  'TOLL_FREE',  '11019987861'));
  phoneNumberInfos.add(new service_cloud_voice.PhoneNumberInfo('+11101000011',  'US',  'TOLL_FREE',  '11101000011'));
  return  new service_cloud_voice.PhoneNumberResponse(true, null, phoneNumberInfos);
}
```

`PhoneNumberInfo` contains phoneNumber, countryCode, and an identifier.

