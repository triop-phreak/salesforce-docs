---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3327610ca46ce83a48bbf2953fb48cb89100e5beb46d3bcca2e0511fb19038
title: Warm Transfer to IVR Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_warm_transfer_ivr_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_warm_transfer_ivr_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe382d0ad4316ad3caadcc9b45d236a2f4a2c4b6f2e5568f6ba7355403be57c
description: Reps can initiate a call transfer to an active Omni-Channel flow instead of a queue or another rep. Depending on how the flow is built, the flow can play prompts and collect keypad input while the rep stays on the line, route the caller to a specialist, or both. The flow drives the interaction while it runs, and when the flow completes without routing, control returns to the rep to continue the conversation with the caller. This gives reps a declarative way to bring IVR treatment—consistent disclosures, validated data capture, routing—into a live conversation, instead of reading scripts manually or searching for the right specialist.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Warm Transfer to IVR Flow

Reps can initiate a call transfer to an active Omni-Channel flow instead of a queue or another rep. Depending on how the flow is built, the flow can play prompts and collect keypad input while the rep stays on the line, route the caller to a specialist, or both. The flow drives the interaction while it runs, and when the flow completes without routing, control returns to the rep to continue the conversation with the caller. This gives reps a declarative way to bring IVR treatment—consistent disclosures, validated data capture, routing—into a live conversation, instead of reading scripts manually or searching for the right specialist.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## How It Works

The three scenarios differ in whether the caller is placed on hold and whether the call returns to the rep or moves to a specialist.

- **IVR only (no routing)** — The flow plays prompts and collects keypad input, and then ends. The caller isn't placed on hold—both the rep and the caller hear the prompts, and the rep can guide the caller to enter digits. When the flow completes, control returns to the rep to resume with the caller. No transfer of the caller ever occurs; the flow runs as an interlude.
- **IVR, then routing** — The flow plays prompts and collects input while the caller is on the line, and then reaches a Route Work step. At that point, the caller is placed on hold and a standard warm transfer begins: the rep consults with the matched specialist, and then the specialist drops off or merges into a three-way conversation. All routing methods work in this use case—queue-based routing, skill-based routing, or direct rep routing.
- **Routing only** — The flow routes the caller immediately. The caller is placed on hold and a standard warm transfer to the matched specialist begins, with no prompts or data capture. All routing methods work in this use case—queue-based routing, skill-based routing, or direct rep routing.

In every scenario, the flow stays in control while it runs. Subsequent steps—additional prompts, routing actions, or record updates—run in the order that the flow defines them.

## What Gets Recorded and Transcribed

- Prompts played by the flow are recorded but not transcribed, so you keep an audio record of what the caller heard, such as a verbatim disclosure, as proof.
- Keypad (DTMF) entries that the caller makes during the flow aren't recorded and aren't transcribed, which keeps sensitive input, such as acknowledgments or policy numbers, out of the recording and transcript.

Throughout the conversation, the rep hears both the prompts and the caller's keypad tones, so the rep can confirm that the caller is progressing and step in if the caller needs help.

## Use Cases for Warm Transfer to IVR Flow

The use cases fall into three groups, based on what the flow does after the rep transfers.

- **Deliver a Verbatim Disclosure** — A rep transfers to an IVR-only flow that plays a regulated disclosure word-for-word and captures the caller's keypad acknowledgment. The caller is never placed on hold, the disclosure is recorded as proof, and control returns to the rep when the flow ends.
- **Capture and Validate Caller Input, then Route** — A rep transfers to a flow that captures caller input, such as a policy number, validates it against a Salesforce record, and routes the caller to the owning specialist. The specialist receives a verified, correctly routed caller.
- **Skills-Based Warm Escalation** — A rep transfers to a routing-only flow that immediately performs routing to the right specialist, such as a fraud desk, via a standard warm transfer—no data capture required.

- **[Configure a Warm Transfer to an IVR Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_configure_warm_transfer_to_flow.htm&release=264.0.0&type=5)**  
    Let reps hand a caller to an IVR flow directly from the console for verbatim playback, keypad capture, or specialist routing. The caller stays on the line while the flow runs, and control returns to the rep, or moves to a specialist, as the flow dictates. Use it to deliver regulated disclosures word-for-word, capture and validate caller input, or route to the right skill, all without the rep leaving the call or the caller being cold-dropped.