---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 029619178a0bebcc7d82d05ea0918fbb55e3f9156da277ee684c8de45d9ed309
title: Agentforce Voice for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e544d8be27f257ba04087dc3ddf9abe3657383cc946eddb1b615c5ffd313c2e
description: By using Agentforce Voice for Payer Contact Center, members can get faster resolution to their queries from the Health Contact Center Assistant anytime during the day, instead of waiting for a human representative to answer. The Health Contact Center Assistant is the Agentforce Voice agent for payer contact center. It searches for and verifies the caller, and answers questions on claim and prior authorization denials, member plan coverage, and in-network providers. The Health Contact Center Assistant can search an existing case and creates a new case for every inquiry. It escalates complex queries to a representative or, for cases that stay open, sends the member an email with the case details so they can follow up. Agentforce Voice for Payer Contact Center works for both voice calls and messaging channels.
products:
  - Health
release: "264"
---
# Agentforce Voice for Payer Contact Center

By using Agentforce Voice for Payer Contact Center, members can get faster resolution to their queries from the Health Contact Center Assistant anytime during the day, instead of waiting for a human representative to answer. The Health Contact Center Assistant is the Agentforce Voice agent for payer contact center. It searches for and verifies the caller, and answers questions on claim and prior authorization denials, member plan coverage, and in-network providers. The Health Contact Center Assistant can search an existing case and creates a new case for every inquiry. It escalates complex queries to a representative or, for cases that stay open, sends the member an email with the case details so they can follow up. Agentforce Voice for Payer Contact Center works for both voice calls and messaging channels.

## What Queries the Health Contact Center Assistant Supports

The Health Contact Center Assistant handles low-risk, high-frequency member inquiries. It answers questions in these areas, and it can also look up existing cases on the caller's account.

- **Claims.** Claim status, denial reasons, cancellation details.
- **Prior authorizations.** Prior authorization status and denial reasons for a member.
- **Provider network.** In-network provider search scoped to the member's plan.

Subagents support these query areas: Contact Center Identity Verification, Claims Service Assistant, Prior Authorization Assistance, Provider Network, and General FAQ. To answer queries beyond these areas, extend the Health Contact Center Assistant with additional subagents. For anything outside its configured areas, the Health Contact Center Assistant transfers the call to a representative.

## How a Call Flows

A typical call moves through up to eight stages, depending on the caller's request.

1. **Caller connects.** The member dials the phone number that you configured for your contact center. Salesforce Voice routes the call to the Health Contact Center Assistant agent template.
2. **Member search.** The Health Contact Center Assistant searches for the member by first name, last name, and date of birth. Salesforce doesn't automatically pass caller context to the voice call or messaging session, so the Health Contact Center Assistant asks the caller to announce this information during the call.
3. **Identity verification.** Before the Health Contact Center Assistant shares any protected health information, it verifies the caller by phone number and ZIP code by default. You can configure the two verification fields to any fields on the Account object.
4. **Intent detection and response.** The Health Contact Center Assistant identifies the reason for the call and routes to the appropriate subagent: claims, prior authorization, member plan coverage, or provider network. The subagent retrieves the information, and the Health Contact Center Assistant reads it back to the caller.
5. **Case lookup.** If the caller asks about the status of an existing case, the Health Contact Center Assistant asks for the case number and looks up the case.
6. **Case creation.** If the caller asks for follow-up help, the Health Contact Center Assistant creates a case. It creates a separate case for each distinct intent in the call, so a claim inquiry and a coverage inquiry on the same call produce two cases. Resolved inquiries auto-close, and unresolved ones stay open.
7. **Call escalation.** If the caller's request falls outside the four supported areas, identity verification fails, or the caller asks to talk to a person, the Health Contact Center Assistant transfers the call to a representative. It preserves the caller's verified identity, any draft cases, and the conversation summary so the representative picks up in full context.
8. **Post-call automation.** After the call ends, post-call flows summarize the transcript into the description field of the voice call record or messaging session record, and create engagement records that link to the member's account: engagement interaction, engagement attendee, and engagement topic.

## Key Records the Health Contact Center Assistant Creates

Each call produces a set of related records that give your team a full view of the interaction.

- **Voice Call or Messaging Session.** Captures the interaction itself. The identity verification subagent stamps the verified person account on the record's **Related Record** field. When the interaction status changes to Completed, post-call flows summarize the transcript into the **Description** field.
- **Search Case.** When a caller asks about the status of an existing case, the Health Contact Center Assistant looks up the case by case number.
- **Case.** One case per distinct intent. Post-call flows stamp a summary of the call on the case Description field. If the query resolves during the call, the case auto-closes. Otherwise, the case stays open for follow-up, and the member receives an email with the case details so they can follow up.
- **Engagement Interaction.** Links the caller (as initiating attendee) to the conversation summary.
- **Engagement Attendee.** Marks the caller as authenticated and verified so a representative picking up an escalation skips re-verification.
- **Engagement Topic.** One record per topic that the caller discusses on the call. For example, a topic for the claim inquiry and a separate topic for the deductible question.

To review these records, contact center reps navigate to the engagement records directly. The person account page doesn't show the engagement interaction, attendee, and topic records by default.

## Escalation to a Representative

The Health Contact Center Assistant transfers the call to a representative when the caller's intent is outside its four supported topics, when identity verification fails, or when the caller asks for a representative. Agentforce Voice includes an escalation subagent in the template, but it doesn't ship with routing logic. Configure your own escalation flow using Service Cloud routing.

When an escalation triggers, the Health Contact Center Assistant preserves the caller's verified identity, any draft cases, and the conversation summary. The representative inherits full context and doesn't re-verify the caller or ask them to repeat information.

## Case Notification Emails

To give callers a reference for follow-up conversations, the Health Contact Center Assistant sends case creation emails directly from its post-call flows. The member receives an email with the case number, and no additional configuration of the Salesforce case notification feature is required. If your org already sends case creation notifications through its own flows, remove or disable the email action in the Health Contact Center Assistant flows to avoid duplicate emails.

To customize the sender address, subject, or body, edit the Send Case Creation Email to Contact element in each flow. By default, the sender address is noreply@xxx.com. The emailSubject and emailBodyTextTemplate values are defined in the flow resources and can be updated there.

## Considerations and Limitations

- **Identity verification and member search.** By default, the Health Contact Center Assistant asks the caller for first name, last name, and date of birth to identify the member, followed by phone number and ZIP code for verification. The two verification fields are configurable to any field on the Account object. To use Member ID, add a Member ID field to the Account object, and then update the Identity Verification flow and the identity verification subagent's instructions. For an alternative verification method, such as one-time passwords, replace the default identity verification subagent with the Service Cloud out-of-the-box identity verification subagent.
- **Handoff to a representative.** Agentforce Voice includes an escalation subagent in the template, but you must configure Service Cloud routing to hand a call off to a representative. When an escalation triggers, the Health Contact Center Assistant preserves verified identity, draft cases, and the conversation summary on the interaction records, but doesn't automatically present them to the representative on pickup. Configure conversation catch-up to surface this context.
- **Sending address for case notification emails.** The Health Contact Center Assistant flows send case emails from a default sender address of noreply@xxx.com. To send from a different address, configure an org-wide email address and update the Send Case Creation Email to Contact element in each flow.
- **Separate cases per intent.** Each intent that the Health Contact Center Assistant detects on a call creates a separate case. This structure supports per-intent reporting on call volume, though one call can generate multiple cases.
- **Related records aren't on the account page by default.** Engagement interaction, attendee, and topic records live under their own tabs. To surface them on the person account page, add them as related lists in the page layout.
- **Workflow-specific terminology.** By default, the Health Contact Center Assistant doesn't offer to "file a dispute" or "start an appeal," because those terms map to workflows that aren't part of the template. The Health Contact Center Assistant creates a case instead. To handle terms like _dispute_ or _appeal_ with a specific action, customize the Health Contact Center Assistant's instructions and add the corresponding workflows.
- **Proactive claim prediction.** The Health Contact Center Assistant asks for the claim number or a description of the claim. It doesn't predict which claim a caller is asking about based on recent activity.
- **Languages beyond English and Spanish.** Agentforce Voice inherits language support from Salesforce Voice. English is the default, and Spanish requires additional configuration.
- **Caller personas.** The Health Contact Center Assistant supports member callers only. Other personas, such as providers or caregivers, aren't supported.