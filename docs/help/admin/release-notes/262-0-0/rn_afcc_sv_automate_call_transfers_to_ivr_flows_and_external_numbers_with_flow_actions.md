---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e139bb692bade12bdb512649060f36e2f190d132b85f4d5e6da8b2a8c4e14a
title: Automate Call Transfers to IVR Flows and External Numbers with Flow Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_afcc_sv_automate_call_transfers_to_ivr_flows_and_external_numbers_with_flow_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_sv_automate_call_transfers_to_ivr_flows_and_external_numbers_with_flow_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2d26f68e9ce12c43ea38cc35bd72fb44872e72269aec05192d7fd3d294f5b6a
description: Optimize voice call routing and preserve customer context by executing Omni-Channel flows directly from active calls or inbound channels. Guide callers through automated IVR prompts, collect keypad inputs, and route interactions to queues, internal reps, or PSTN such as third-party specialists or Payment Card Industry Data Security Standard (PCI Pal). Reps can initiate warm or cold transfers to a flow or route calls automatically to an external number without their involvement.
products:
  - Cross Cloud
release: "262"
---
# Automate Call Transfers to IVR Flows and External Numbers with Flow Actions

Optimize voice call routing and preserve customer context by executing Omni-Channel flows directly from active calls or inbound channels. Guide callers through automated IVR prompts, collect keypad inputs, and route interactions to queues, internal reps, or PSTN such as third-party specialists or Payment Card Industry Data Security Standard (PCI Pal). Reps can initiate warm or cold transfers to a flow or route calls automatically to an external number without their involvement.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice (Native Telephony)

**Who:** To configure IVR and External Call Routing, you need the Agentforce Contact Center Admin (Salesforce Voice) permission set.

**Why:** Protect sensitive customer data during payment capture using granular Dual-Tone Multi-Frequency (DTMF) suppression rules that allow or block keypad tones per participant, keeping card details hidden from representatives, call legs, and recordings. Eliminate manual workarounds and improve caller satisfaction with automated experiences.