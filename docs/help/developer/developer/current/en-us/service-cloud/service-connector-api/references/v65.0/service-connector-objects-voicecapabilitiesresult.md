---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f64452fac7ab0717ecdc1f1f123bc94de2de179b5f21a296f5d938b847ece246
title: VoiceCapabilitiesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-voicecapabilitiesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-voicecapabilitiesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 152f2398983fbbf539c0fcae39a87f6fa9efb02877d0a94c241a113d646c32a3
products:
  - Service Cloud
---

# VoiceCapabilitiesResult

Represents the result type for the rep capabilities for Voice.

## Constructor

`new VoiceCapabilitiesResult(param)`

## Functions Where Used

- [`getVoiceCapabilities()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getvoicecapabilities.md)

## Parameters

| Field                         | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                         | object  | Parameters associated with the Voice capabilities result.                                                                                                                                                                                                                                                                                                                                         |
| param.hasBlindTransfer        | boolean | Indicates whether the vendor supports blind transfer. The default value is `false`.                                                                                                                                                                                                                                                                                                               |
| param.hasConsult              | boolean | Indicates whether a rep can make consult calls (`true`) or not (`false`). The default is `false`.                                                                                                                                                                                                                                                                                                 |
| param.hasMerge                | boolean | Indicates whether merge is supported.                                                                                                                                                                                                                                                                                                                                                             |
| param.hasMute                 | boolean | Indicates whether mute is supported.                                                                                                                                                                                                                                                                                                                                                              |
| param.hasPhoneBook            | boolean | Indicates whether rep-to-rep and rep-to-queue calls are enabled in the Omni-Channel widget. The default value is `false`.                                                                                                                                                                                                                                                                         |
| param.hasRecord               | boolean | Indicates whether recording is supported.                                                                                                                                                                                                                                                                                                                                                         |
| param.hasSupervisorBargeIn    | boolean | Indicates whether the supervisor can barge in. The default value is `false`.                                                                                                                                                                                                                                                                                                                      |
| param.hasSupervisorListenIn   | boolean | Indicates whether the supervisor can listen in.                                                                                                                                                                                                                                                                                                                                                   |
| param.hasSwap                 | boolean | Indicates whether swap is supported.                                                                                                                                                                                                                                                                                                                                                              |
| param.signedRecordingDuration | string  | The signed recording duration.                                                                                                                                                                                                                                                                                                                                                                    |
| param.signedRecordingUrl      | string  | The signed recording URL.                                                                                                                                                                                                                                                                                                                                                                         |
| param.supportsMos             | boolean | Indicates whether the vendor supports MOS scores.                                                                                                                                                                                                                                                                                                                                                 |
| param.isDialPadDisabled       | boolean | Indicates whether the dial pad in the softphone is disabled (true) or enabled (false) when the rep is online and there are no active calls. By default, this value is false, meaning the dial pad remains enabled in the softphone when the rep is online and there are no active calls. If true, the dial pad is disabled in the softphone when the rep is online and there are no active calls. |
| param.isPhoneBookDisabled     | boolean | Indicates whether the phone book in the softphone is disabled (true) or enabled (false) when the rep is online and there are no active calls. By default, this value is false, meaning the phone book remains enabled when the rep is online and there are no active calls. If true, the phone book is disabled in the softphone when the rep is online and there are no active calls.            |
| param.isHidSupported          | boolean | Indicates whether the Human Interface Device (HID) headset controls are enabled (true) or disabled (false). By default, this value is false, meaning the headset controls are disabled. If true, headset controls are enabled.                                                                                                                                                                    |

## Example

```javascript
new VoiceCapabilitiesResult({
  hasMute: true,
  hasMerge: true,
  hasRecord: true,
  hasSwap: true,
  hasSignedRecordingUrl: false,
  isDialPadDisabled: false,
  isHidSupported: false,
  isPhoneBookDisabled: false,
  supportsMos: true,
  hasSupervisorListenIn: true,
  hasSupervisorBargeIn: false,
  hasBlindTransfer: true,
  signedRecordingUrl: null,
  signedRecordingDuration: null,
});
```
