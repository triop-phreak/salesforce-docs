---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e5b7874ae50671e79b3f87247c94187a37c2a0f2094218248b93efb7b615ab
title: Optimal Speaker Separation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_speaker_separation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_speaker_separation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a5896cdbd139b7fd4b5b037dec1bed52e154bd549841ef70a257b1a318922dd
description: Optimal Speaker Separation helps with the creation of transcripts and call insights, so we recommend that orgs enable the feature to get the most out of Einstein Conversation Insights.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Optimal Speaker Separation

Optimal Speaker Separation helps with the creation of transcripts and call insights, so we recommend that orgs enable the feature to get the most out of Einstein Conversation Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Most video and voice call providers identify speakers on the call. However, in cases where this information isn’t identified or shared, the Optimal Speaker Separation feature is used to help in the creation of transcripts and call insights. This includes non-English calls, video calls where the transcript is not shared, and voice mono calls (those that only use one channel for transmission.

Many Einstein Conversation Insights features rely on the availability of separate speaker tracks, so we recommend that all users enable the feature. If a user opts out from Optimal Speaker Separation and makes a call that would otherwise use the feature, then some call insights are still available, but no transcript or actions items are generated.

Acoustic data used for speaker separation is private and is not tracked or used for purposes other than speaker separation in features that require it. Speakers are separated but they are not identified. After we process calls for transcription, conversation insights, action items, and coaching recommendations relevant to your teams:

- We delete the acoustic features that are used to separate speakers from our system.
- The data is not retained after an individual call is processed.
- Speaker data is not shared with third parties.
- The insights generated are private to your org.