---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98b9797cd1e250d9fb0a6a05c074153eb3d06ade9a142f0875b1382aac96181d
title: New and Changed Invocable Actions in Agentforce Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bd50315c63468ad4194fa1e669748931df92e542db8cc98053c20ec5bdacd04
description: Use the new invocable actions in Agentforce Health (formerly Health Cloud).
products:
  - Cross Cloud
release: "264"
---
# New and Changed Invocable Actions in Agentforce Health

Use the new invocable actions in Agentforce Health (formerly Health Cloud).

Get available appointment slots for healthcare providers or assets based on specified criteria

Use the new GetAppointmentSlots action.

Parse the JSON response from the Parse Conversation Inquiries prompt template into a conversation summary

Use the new ParseConversationResponse action.

Return a JSON array of identity verification field descriptors that an Agentforce agent uses to collect caller answers

Use the new SerializeVerificationContext action.

Validate caller-provided answers against the active identity verification session

Use the new ValidateIdVerifAnswers action.

Create and schedule home healthcare visits, such as start-of-care or recurring visits, based on specified work types, skills, time slots, and a patient's address

Use the new scheduleHmHlthcrVst action.

#### See Also

- [_Salesforce Developer Guide:_ Get Appointment Slots](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_actions_get_appointment_slots.htm)
- [_Salesforce Developer Guide:_ Parse Conversation Response](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_actions_parse_conversation_response.htm)
- [_Salesforce Developer Guide:_ Serialize Verification Context](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_actions_serialize_identity_verification_context.htm)
- [_Salesforce Developer Guide:_ Validate Identity Verification Answers](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_actions_validate_identity_verification_answers.htm)
- [_Salesforce Developer Guide:_ Schedule Home Health Care Visits](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-schedule-home-healthcare-visits.html)
- [_Salesforce Help:_ Create Custom Extraction Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_custom_template.htm&language=en_US)