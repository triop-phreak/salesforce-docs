---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fedc44edfaa7716ef8e052266ec25e5257c057aab3804f66739f1d9970ede35
title: Salesforce Voice with Partner Telephony Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-apex-reference.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7863be37e518bded9dc0d438b3d09da21f71b6b9c4dc34110432df4d0cf84800
products:
  - Service Cloud Voice
---



# Salesforce Voice with Partner Telephony Apex Reference

Salesforce Voice with Partner Telephony uses several Apex classes.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

To automate all user operations on the contact center in Salesforce, partners must provide an Apex integration class that implements the supported Apex interfaces.

**note:** Make sure, along with implementing the supported interfaces, you also declare that capability in [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm). If you don’t declare the capability, your implemented methods aren’t called.

When implementing an Apex interface method, if the operation is successful, create a response object using the response constructor with success as `true` and set the response field. If the operation fails, create a response object with success as `false`, an appropriate `errorMessage`, and a null response field.

The following interfaces can be implemented by partners.

## service_cloud_voice.ContactCenterInfo

For guidance on this Apex class, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.IntelligenceServiceAndSignalsInfo

For guidance on this Apex class, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.IntelligenceServiceProvider

For guidance on this Apex interface, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.IntelligenceServiceRequest

For guidance on this Apex class, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.IntelligenceServiceResponse

For guidance on this Apex class, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.IntelligenceSignalType

For guidance on this Apex class, see [Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md).

## service_cloud_voice.GroupSetup

For guidance on this interface, see [Associate Partner Telephony Users and Groups with Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-users-groups-queues.md).

## service_cloud_voice.IntelligenceServiceProvider

For guidance on this interface, see Enable Conversation Intelligence for Partner System Intelligence Signals.

## service_cloud_voice.KeyProvider

Implement this interface to automate key provisioning and renewal. Whenever a Salesforce contact center is connected to the partner system (during contact center creation flow or later using the **Connect Account** button on the contact center details page), Salesforce calls the `getPublicKey` method on the integration class. The same method is also called when the public key is renewed (using the **Update Key** button on the contact center details page).

For this interface, turn on the `keyProvisioningSupported` capability.

```apex
KeyResponse getPublicKey(ContactCenterInfo contactCenterInfo);
```

`KeyResponse` contains four fields: a success flag, an error message, a public key, and the expiration date of the public key.

## service_cloud_voice.PartnerConnector

For this interface, turn on the `namedCredentialSupported` capability. This interface contains one method.

```apex
ConnectPartnerResponse connect(service_cloud_voice.ContactCenterInfo contactCenterInfo);
```

The `ConnectPartnerResponse` response has three fields:

- `Success`: Boolean value for whether operation was a success or failure.
- `contactCenters`: Map of partner contact center ID and partner contact center name.
- `errorMessage`: Failure message if the operation failed.

Use the following constructor to create a response instance:

```apex
ConnectPartnerResponse(boolean success, Map<String, String> contactCenters, String errorMessage);
```

The `ContactCenterInfo` input value contains information about the contact center, such as the internal name, the display name, the org ID, the partner contact center ID, and the fully qualified name of the named credential selected by user.

## service_cloud_voice.PartnerSSO

Implement this interface to set up SSO for the reps with Salesforce as an identity provider. See [Set Up Single Sign-On](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sso.md) for more information.

For this interface, turn on the `agentSSOSupported` capability. It contains two methods.

```apex
PartnerResponse setupSamlIdentityProvider(SetupSamlIdpRequest setupSamlIdpRequest);
```

This method is used to create a SAML identity provider in the partner account. `SetupSamlIdpRequest` has two fields: the SAML XML and the named credential. The SAML XML is generated from the Salesforce identity provider. You can reuse an identity provider since this is needed one time per account.

```apex
ConnectedAppSetupParams getConnectedAppSetupParams(ContactCenterInfo contactCenterInfo);
```

This method is called from Salesforce to get the `ConnectedAppSetupParams`, which contains fields to create an external client app (previously a connected app) in Salesforce. `ConnectedAppSetupParams` contains `acsUrl`, `entityUrl`, `customAttributes` and `sloUrl`.

## service_cloud_voice.PhoneNumberProvider

Implement this interface to support listing phone numbers when creating contact center channels.

```apex
PhoneNumberResponse listPhoneNumbers(service_cloud_voice.PhoneNumberRequest phoneNumberRequest);
```

`PhoneNumberResponse` contains a list of `PhoneNumberInfos`. `PhoneNumberInfo` contains phoneNumber, countryCode, and an identifier.

`PhoneNumberRequest` contains `ContactCenterInfo`.

## service_cloud_voice.QueueManager

For guidance on this interface, see [Associate Partner Telephony Users and Groups with Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-users-groups-queues.md).

## service_cloud_voice.QueueSetup

For guidance on this interface, see [Associate Partner Telephony Users and Groups with Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-users-groups-queues.md).

## service_cloud_voice.RecordingMediaProvider

For this interface, turn on the `einsteinConversationInsightsSupported` capability. It contains one method to provide the recording URLs, which can be downloaded and analyzed.

```apex
RecordingMediaResponse getSignedUrls(service_cloud_voice.RecordingMediaRequest request);
```

The `RecordingMediaResponse` response is a list of `RecordingMediaItem` objects. Each item contains `recordingUrl`, `partnerVoiceCallId`, and an error message if the recording URL isn’t present. Use the following constructor to create an instance of `RecordingMediaItem`:

```apex
RecordingMediaItem(String vendorCallKey, String signedRecordingUrl, String expiryTime, String errorCode);
```

Set the `expiryTime` parameter to the length of time, measured in minutes, before the signed recording URL (`signedRecordingUrl`) expires. If `signedRecordingUrl` doesn't expire, set `expiryTime` to `NULL`. The `signedRecordingUrl` must match these regex expressions.

- For AWS: `https://[a-z\d\.-]*s3[a-z\d\.-]*amazonaws\.com\S*\.(?P<file_extension>wav|mp3|flac|mp4|m4a)`
- For Google Cloud: `https://storage.googleapis.com/[a-z\d\.-]*/\S*\.(?P<file_extension>wav|mp3|flac|mp4|m4a)`

Set the `errorCode` parameter to the HTTP error code that's returned if the recording URL (`recordingUrl`) doesn't exist. Salesforce will retry the voice call for all error codes except for error code 404. If an error code is not expected, set the value to `NULL`.

The `RecordingMediaRequest` input value contains the named credentials to be used for the callout, and the list of partner Voice Call IDs for the recording URLs.

## service_cloud_voice.TransferDestinationProvider

For this interface, turn on the `partnerTransferDestinationsSupported` capability. It contains one method to fetch rep queues.

```apex
TransferDestinationResponse getQueues(service_cloud_voice.ContactCenterInfo contactCenterInfo);
```

The `TransferDestinationResponse` response contains three fields: a success flag, a map of queue ID and queue names, and an error message for a failed operation. Use the following constructor to create a response instance:

```apex
TransferDestinationResponse (boolean success, Map<String, String> queues, String errorMessage);
```

## service_cloud_voice.UserSyncing

Implement this interface to automate user syncing. Whenever a user is added or removed from the Salesforce contact center, Salesforce calls these methods on the integration class. For this interface, turn on the `userSyncingSupported` capability.

```apex
UserSyncingResponse addUsersToContactCenter(UserSyncingRequest userSyncingRequest);
```

The `UserSyncingResponse` response contains three fields: a success flag, an error message, and a map of a Salesforce user ID and a partner system user ID.

**note:** User addition and removal is atomic. That is, users are added or removed in Salesforce only if all the users in that batch are successfully added or removed in a partner system.

`UserSyncingRequest` contains a Salesforce contact center ID, a named credential, and a list of UserInfo objects, each having a Salesforce user ID, first name, last name, and the Salesforce username of the rep.

## service_cloud_voice.UpdateOrgDomainProvider

Your org’s [My Domain](https://help.salesforce.com/s/articleView?id=products.domain_name_overview.htm&type=5) is a subdomain for the URLs that Salesforce uses to serve your org. That means that some URLs that are used for Salesforce Voice features, such as the Connector URL, the telephony API (SCRT2 URL), and the Connect API URL, contain the domain value. If you change your My Domain name, that subdomain value changes and impacts the URLs used by Salesforce Voice features. In that situation, this Apex class notifies you of updated domain information.

Implement this interface to get notified of My Domain changes in your org.

```apex
PartnerResponse updateOrgDomainValues(service_cloud_voice.ContactCenterInfo contactCenterInfo);
```

This method has a parameter, `ContactCenterInfo`, which contains two new properties:

- `orgDomainVal` contains the latest value for the My Domain URL.
- `scr2Url` contains the URL for the SCRT2 server.

`ContactCenterInfo` also has the following properties: `contactCenterId`, `partnerContactCenterId`, `internalName`, `displayName`, `namedCredentials`, `orgId`.

## service_cloud_voice.VendorConfigProvider

Implement this interface to support multiple connector URLs and login URLs in your managed package. See [Configure Multiple Connector URLs](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_multiurl.htm).

## service_cloud_voice.VFSProvider

Implement this interface to let a Bring Your Own Telephony (BYOT) contact center procure and claim phone numbers and personalize voicemail greetings through your telephony system. To support phone number management, turn on the `phoneNumberProcurementSupported` capability. To support voicemail features, turn on the `voicemailPersonalizationSupported` capability. This interface contains five methods.

```apex
service_cloud_voice.PhoneNumberResponse getAvailablePhoneNumbers(service_cloud_voice.ListAvailablePhoneNumbersRequest listAvailablePhoneNumbersRequest);
```

Returns the available phone numbers from your telephony system's inventory. The `ListAvailablePhoneNumbersRequest` input contains the search criteria: the phone number country code, prefix, and type, and the maximum number of results to return. `PhoneNumberResponse` contains a success flag, a list of `PhoneNumberInfo` objects, and an error message for a failed operation. Each `PhoneNumberInfo` contains a phone number, a country code, a type, and an identifier. Salesforce calls this method when a rep opens the number claim page for the contact center.

```apex
service_cloud_voice.PhoneNumberResponse getClaimedPhoneNumbers(service_cloud_voice.ContactCenterInfo contactCenterInfo);
```

Returns the phone numbers already claimed for the organization. The `ContactCenterInfo` input identifies the contact center. `PhoneNumberResponse` contains the list of claimed phone numbers. Salesforce calls this method when a rep views the claimed numbers list for the contact center.

```apex
service_cloud_voice.PartnerResponse claimPhoneNumber(service_cloud_voice.NumberProcurementRequest numberProcurementRequest);
```

Claims a phone number for the organization. The `NumberProcurementRequest` input contains the contact center information, the phone number in E.164 format, and an optional description. `PartnerResponse` contains a success flag and an error message for a failed operation. Salesforce calls this method when a rep claims a phone number during setup.

```apex
service_cloud_voice.VoicemailRecordingResponse syncVoicemailRecording(service_cloud_voice.VoicemailRecordingRequest voicemailRecordingRequest);
```

Uploads a voicemail greeting file to your telephony system's storage. The `VoicemailRecordingRequest` input contains the contact center information and the ContentDocument IDs of the files to upload. Retrieve each file from the ContentVersion record, upload it to your storage, and return the storage URL. `VoicemailRecordingResponse` contains a success flag, an error message for a failed operation, and a map of each ContentDocument ID to the storage URL where the file was uploaded. Salesforce stores the returned URL in the `GreetingUrl` field of the `VoiceMailGreeting2` record.

```apex
service_cloud_voice.PartnerResponse deleteVoicemailRecording(service_cloud_voice.VoicemailRecordingRequest voicemailRecordingRequest);
```

Deletes a voicemail greeting from your telephony system's storage. The `VoicemailRecordingRequest` input contains the contact center information and the storage URL of the file to delete, taken from the `GreetingUrl` field of the `VoiceMailGreeting2` record. `PartnerResponse` contains a success flag and an error message for a failed operation. Salesforce calls this method when a rep removes a voicemail greeting during setup.
