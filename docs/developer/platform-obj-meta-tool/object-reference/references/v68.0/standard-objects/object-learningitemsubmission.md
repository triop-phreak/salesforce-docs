---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baa4abf10855cbaf69740f864a98e53cdb2c22adbf586258269fbb3f609f99cf
title: LearningItemSubmission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-learningitemsubmission.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemsubmission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 208d0ac59b79e0932b4aa2fa03dbc477215b12047ea7ace6eb53b8adeedd9f10
products:
  - Salesforce Platform
---
# LearningItemSubmission

Represents a link to a resource, such as a video recording, that a user submits as part of a Feedback Request exercise in an Enablement program. For peer and manager feedback, this resource can be a recording of a user’s sales patch. For Einstein Coach feedback, this resource can be a video call, and Einstein generates feedback from the call’s transcription.

## Version

Introduced in API version 59.0.

This object is available in API version 59.0 and later, but Einstein Coach is available only in API version 61.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- A learning item submission record is created when users take an Enablement program that includes a Feedback Request exercise for peer and manager feedback.

- For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- To access exercises that use Einstein Coach, the Use Einstein Coach permission is required. This permission is enabled by default as part of the Access Einstein Coach permission set, which comes with the Enablement add-on license.

## Fields

### CallId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the video call that a user submits for Einstein Coach feedback. Einstein generates feedback for the user based on the call’s transcription. This field is a polymorphic relationship field.
- **Relationship name:** Call
- **Relationship type:** polymorphic
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### LearningItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the LearningItem record for the Feedback Request exercise, where the `Type` of the learning item is `LearningPractice`. This field is a relationship field.
- **Relationship name:** LearningItem
- **Relationship type:** relationship
- **Refers to:** [LearningItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html)

### Url

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** URL of the content that a user submits for peer and manager feedback. For example, a link to a video recording of a sales rep’s practice pitch.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LearningItemSubmissionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [LearningItemSubmissionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

