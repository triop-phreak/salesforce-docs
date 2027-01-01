---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695af9492b4c624b32b70bcbe650c89820f1447a506c50a7e688f3cef0c6ab7e
title: How Visit Agent Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_visit_agent_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_visit_agent_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a8144ccbd3ff56ba7d1829aa8790815a40f08ebd338535cb429eb0f521fa87b
description: Visit Agent uses on-device speech-to-text transcription to capture healthcare provider (HCP) engagement details and auto-populate visit records. No internet connection required. Before deploying Visit Agent for your field reps, review how data processing, territory priming, privacy handling, and group visit limitations work.
products:
  - Life Sciences
release: "264"
---
# How Visit Agent Works

Visit Agent uses on-device speech-to-text transcription to capture healthcare provider (HCP) engagement details and auto-populate visit records. No internet connection required. Before deploying Visit Agent for your field reps, review how data processing, territory priming, privacy handling, and group visit limitations work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Life Sciences Cloud mobile app for iOS (iPad)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Agentforce for Life Sciences Cloud add-on.</td></tr></tbody></table>

## What Visit Agent Captures

After a rep transcribes the visit details, Visit Agent auto-populates these fields on the Visit record based on the voice recording.

Visit Agent populates these fields as drafts.

 
| Field | How It's Populated |
| --- | --- |
| Account | Carried from the account the rep selected before transcribing visit details |
| Products Discussed | Matched against the rep's territory-aligned product list |
| Product Messages | Matched from active ProductMessage records for each discussed product |
| HCP Reactions | AI-generated draft label for each product message: positive, negative, or neutral |
| Presentations Shown | Matched from marketing presentations associated with discussed products |
| Contact Point Address | Matched against ContactPointAddress records for the account |
| Visit Start Time and Visit End Time | Extracted from what the rep said, or device time when time is unavailable in the rep's transcription. |

Reps review every value before saving.

Reps enter or update these fields manually:

- Channel — Face-to-face, Remote, Video, or Phone
- HCP attendees other than the primary account
- Samples distributed
- Direct to Practitioner requests
- Promotional materials left behind
- Record Type (see [Record Type Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_visit_agent_overview.htm&release=264.0.0&type=5))
- Any custom fields on the Visit object

## Language Support

Visit Agent supports English only.

## Product Recognition and Territory Priming

Visit Agent primes speech-to-text with the rep's territory-aligned products and the selected account name before each recording. It includes only active company products in the rep's territory.

## Custom Vocabulary

Visit Agent derives its priming vocabulary automatically from the rep's territory-aligned product list and the selected account name. Admins can't add custom synonyms or brand aliases.

## Channel

The picklist configuration in Salesforce determines the default value for the **Channel** field.

## Record Type Configuration

Visit Agent doesn't infer the visit record type from conversation content. Record type assignment follows the standard Visit Management precedence:

- Account-to-visit record type mapping
- User profile default record type
- The record type of an existing unsubmitted planned visit

To make sure reps land on the correct record type after recording, configure account-to-visit record type mappings and set profile-level default record types by role before deploying Visit Agent.

## Data Sync and Refresh

Product, account, and territory data stays current through the standard mobile sync.

## Data Privacy and On-Device Processing

Visit Agent processes all speech-to-text transcription, entity extraction, and HCP Reaction inference on-device. The agent doesn't send data off the device, retain audio after transcription, or store transcripts separately after you save the visit record.

## Group Visit or Multi Attendee Visit Limits

Visit Agent doesn't support Group Visit. Visit Agent captures one primary account per session—the account that the rep selects before recording. It doesn't expand attendees by affiliation or resolve named attendees mentioned during recording.

## Integration Limits for Visit Agent

Visit Agent runs as an on-device process and isn't a cloud-connected subagent. You can't call Visit Agent from a cloud Agentforce orchestrator. Additionally, Visit Agent doesn't expose hooks for custom automation inside its data extraction and mapping.

## Before Deploying Visit Agent

Visit Agent requires a physical Apple Silicon iPad with Apple Intelligence turned on, so you can't test it in a simulator or browser harness.

Before you turn on Visit Agent for each territory, verify these requirements.

- Products aligned with the territory are correct and current.
- Life Sciences Cloud mobile sync completes successfully and metadata is up to date.
- Sales reps are trained to review all populated values on the review page before saving.