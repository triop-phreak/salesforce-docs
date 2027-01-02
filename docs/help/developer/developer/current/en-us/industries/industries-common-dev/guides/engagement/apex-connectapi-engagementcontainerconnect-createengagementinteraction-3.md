---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d14f8a3ffda939ae115cab8bcc8786486a3cb4d8ea7722e98d43383cd5b72aa3
title: createEngagementInteraction(engagementContainerInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-engagementcontainerconnect-createengagementinteraction-3.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-engagementcontainerconnect-createengagementinteraction-3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9eb9fc83ed1c4e36b2195023e4a4afc4bfe6e4ec1f72596dcf6cf0ed3a590e0
products:
  - Industry Solutions
---

# `createEngagementInteraction(engagementContainerInput)`

Create an engagement interaction record.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.EngagementsCreateOutput createEngagementInteraction(ConnectApi.EngagementsCreateInput engagementContainerInput)`


## Parameters

- _engagementContainerInput_

  - : Type: [`ConnectApi.EngagementsCreateInput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-engagements-create.md)

    Input representation of the engagements create request.

## Return Value

Type: [`ConnectApi.EngagementsCreateOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-create-output.md)

## Example



```apex
Account initiatingUserAccount = new Account(Name='Test');
insert initiatingUserAccount;
ConnectApi.EngagementInteractionCreateInput interactionInput = new ConnectApi.EngagementInteractionCreateInput();
interactionInput.communicationChannel = 'Video Call';
interactionInput.attendeeAuthenticated = true;
interactionInput.attendeeVerified = false;
interactionInput.sentiment = 'Positive';
interactionInput.startDateTime = datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
interactionInput.endDateTime = datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
interactionInput.status = 'New';
interactionInput.initiatingAttendeeId = initiatingUserAccount.id;
interactionInput.attendeeAuthenticated = true;
interactionInput.type = 'Inbound';
interactionInput.status = 'New';
interactionInput.attendeeVerificationTime = datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
interactionInput.reason = 'Unknown Charges';
interactionInput.phoneNumber = '9999999999';
ConnectApi.EngagementsCreateInput containerInput = new ConnectApi.EngagementsCreateInput();
containerInput.engagementInteraction = interactionInput;
ConnectApi.EngagementsCreateOutput output = ConnectApi.EngagementContainerConnect.createEngagementInteraction(containerInput);
```
