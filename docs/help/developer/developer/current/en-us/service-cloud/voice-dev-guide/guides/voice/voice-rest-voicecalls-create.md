---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a4715e59dcbeabe499634c863df7ec4cb20b5d05d53d1d08ccc91d5fc34c262
title: Create a Voice Call Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-voicecalls-create.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bd8b19c91f38bef7bc11b76e1bc219ebc2442ecaf296f6de86abdfa53987266
products:
  - Service Cloud Voice
---

# Create a Voice Call Record

Creates a voice call (`VoiceCall`) record containing the participants (that is, the caller and recipient) in the call.

When you create a voice call record, it creates a conversation in Salesforce. Only use this API in real time, which means that you should invoke this API only when a call is initiated.

This API can also be used to create voice call records for transfer by including the `parentVoiceCallId` parameter in the request payload.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls`

Where `{MyDomain}` is a value configured as part of Salesforce Voice setup.

## HTTP Method

POST

## Headers

- Authorization: Bearer \<token>

    - : String. Standard header. The authorization token, where \<token> is the JSON Web Token (JWT). Required.

- Content-Type: \<format>

    - : String. Standard header. The format of the request body. Valid formats include JSON and XML. For example, `application/json` or `application/xml`. Required.

- Telephony-Provider-Name: \<telephony provider name>

    - : String. Custom header. The name of the telephony provider that calls this API. For example, `Amazon Connect`.

## Parameters

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`callCenterApiName`|string|The API name of the contact center created in Salesforce associated with the voice call record.|Yes|
|`parentVoiceCallId`|string|For transfers, set this value to a Salesforce Voice Call record ID or the voice call’s vendor call key (`vendorCallKey`) representing the parent record to this newly created voice call record. This parameter is required if initiationMethod=transfer.<br/>For additional transfers after a first transfer, set this value to the Voice Call record ID or vendor call key of the first call (the customer call) in the multiple transfer chain.<br/>Only use this property to create voice call records for transfer. Don’t include this property when creating the initial voice call record.|No|
|`vendorCallKey`|string|A unique key that identifies the voice call record within the telephony system. For example, if the telephony system is Amazon Connect, this value is the contact ID in Amazon Connect.<br/>The vendorCallKey record can be associated with multiple VoiceCall records in Salesforce. For example, during a call transfer, if Rep 1 transfers a call to Rep 2, but Rep 2 isn’t available, a second VoiceCall record is created with `VoiceCall.previousCallId` set to the unique ID of the previous call (`voiceCallId`). If Rep 1 transfers the call to yet another rep, a third VoiceCall record is created in the same way.|Yes|
|`to`|string|The phone number or email address to where the voice call is made.<br/>For inbound calls and transfers, set this value to the contact center’s phone number or email address.<br/>If callSubtype is set to `PSTN`, set this value to the default phone number.<br/>If callSubtype is set to `webRTC`, set this value to the default email address. Alternatively, you can pass in the contact information from the third party telephony provider.<br/><ul><li>If the contact information comes from Amazon Connect, set this value to `WEBRTC_DEFAULT` and configure an Attributes block in the Amazon Connect inbound or transfer flow to pass in the email address.</li><li>If the contact information comes from another third party telephony provider, configure the system to pass in an identifying attribute that’s relevant to the call, such as the email address or name.</li></ul><br/>If not set, this value defaults to `WEBRTC_DEFAULT`.|Yes|
|`from`|string|The phone number or email address from where the voice call is made or transferred.<ul><li>For inbound calls, set this value to the end user's phone number or email address.</li><li>For transfers, set this value to the contact center's phone number or email address.</li></ul><br/>If callSubtype is set to `PSTN`, set this value to the default phone number.<br/>If callSubtype is set to `webRTC`, set this value to the default email address. Alternatively, you can pass in the contact information from the third party telephony provider.<br/><ul><li>If the contact information comes from Amazon Connect, set this value to `WEBRTC_DEFAULT` and configure an Attributes block in the Amazon Connect inbound or transfer flow to pass in the email address.</li><li>If the contact information comes from another third party telephony provider, configure the system to pass in an identifying attribute that’s relevant to the call, such as the email address or name.</li></ul><br/>If not set, this value defaults to `WEBRTC_DEFAULT`.|Yes|
|`callOrigin`|string|Information about how this call originated.<br/>Possible values are:<br/><ul><li>Preview. Represents a preview dialer.</li><li>Progressive. Represents a progressive dialer.</li><li>Voicemail. Represents a voicemail call.</li></ul>|No|
|`initiationMethod`|string|The initiation method of the voice call.<br/>Possible values are:<br/><ul><li>Inbound. Represents a voice call that originated from an inbound call.</li><li>Transfer. Represents a voice call that was transferred from another rep. If `initiationMethod` is set to `Transfer`, `parentVoiceCallId` must also be set.</li></ul><br/>Outbound calls aren’t supported.|Yes|
|`queue`|string|Optional queue ID to associate with this voice call. This parameter is only used when `initiationMethod` is set to `Transfer`. It’s ignored for other initiation methods.<br/> You can pass in either the Salesforce queue object ID or the vendor’s external queue ID. Salesforce resolves this value using the entries in the [CallCenterRoutingMap](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_callcenterroutingmap.htm) record.<br/> If the queue is resolved to a valid Salesforce queue, the VoiceCall owner is changed to the queue and the supervisor is able to see the transferred call waiting in the queue.<br/> See [Map Your Salesforce Queues to Telephony Provider Queues](https://help.salesforce.com/s/articleView?id=service.service_map_queues.htm&type=5).|No|
|`startTime`|string|The date and time (in UTC) when the voice call started.|Yes|
|`callSubtype`|string|The network or protocol over which the phone or Voice over Internet Protocol (VoIP) calls are made. <br/>Possible values are:<br/><ul><li>PSTN</li><li>WebRTC</li></ul>Set the value to `PSTN` (public switched telephone network) for phone calls. Set the value to `webRTC` (web real-time communication) for VoIP calls. The default value is PSTN, meaning voice calls are made from landlines and cell phones over the PSTN. Available in API version 62.0 and later.|No|
|`participants`|array|The end-user participant on the voice call. Only one end user can be specified. If there are multiple people in the array, the first person is assigned as the end user.<br/>This property uses the following key-value pair, where `participantKey` is any unique identifier for the end user, and `type` is always "END_USER":<br/> See [participants](#participants) . While `participantKey` takes the end user’s unique identifier, Salesforce internally sets it to “END_USER” for privacy reasons.|Yes|
|`callAttributes`|string|Represents additional fields for the voice call record. The value is a JSON string of key-value pairs. Custom fields in sfdc-\<fieldName>\_\_c format are accepted without restriction. These standard fields are also accepted: <ul><li>SourceType</li><li>ToPhoneNumber</li><li>CallOrigin</li><li>RecordTypeId</li></ul><br/>No other standard fields can be set through this property. Unsupported standard fields are silently excluded from the record creation.<br/>Note: System-managed fields such as [TranscribedLanguage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm), [CallDisposition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm), and [CallStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm) can’t be set through callAttributes.<br/>See [callAttributes](#callattributes).|No|

## participants

```nolang
{
  "participantKey": "UNIQUE ID FOR THE END USER",
  "type": "END_USER"
}
```

```nolang
{
  "participantKey":"5324881f-1e84-4367-8930-f69a74b30ca6", 
  "type": "END_USER"
}
```

## callAttributes

Here’s an example using the standard field SourceType.

```nolang
"callAttributes": "{\"SourceType\":\"Sales\"}"
```

Here's an example using a custom field named "Department__c".

```nolang
"callAttributes": "{\"Department__c\":\"Support\", \"Sales\"}"
```

## Example

Request:

```nolang
POST /telephony/v1/voiceCalls

{
  "callCenterApiName": "MyContactCenter",
  "vendorCallKey": "5324881f-1e84-4367-8930-f69a74b30ca6",
  "to": "+14152988103",
  "from": "+18669483147",
  "initiationMethod": "Inbound",
  "startTime": "2019-07-02T17:32:28Z",
  "callSubtype": "PSTN",
  "participants": [
    {
      "participantKey": "4081456688",
      "type" : "END_USER"
    }
  ],
  "callAttributes": "{\"MyField__c\": \"abc\"}"
}
```

Response:

```nolang
{
  "voiceCallId": "0LQRM0000006CSz",
  "errors": []
}
```

**note:** You may encounter errors when creating a voice call record. These errors can be caused by a number of factors due to triggers, flows, required fields, and field validations. Salesforce bypasses the errors, creates the voice call record, and returns an `errors` response like the one in the following example.

```nolang
{
  "voiceCallId": "0LQS70000004YDG",
  "errors": "We created your voice call but there were some errors : Required fields are missing: 
             [Picklist], Text__c: data value too large: sample123456890"
}
```

If you encounter an `errors` response when creating a voice call record, notify your Salesforce administrator.

**See Also**  


-   [*Object Reference for Salesforce and Lightning Platform:* VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm)

