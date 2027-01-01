---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22ba127285ad1dce3a2d9faa891c64eaafb66beb6da307eb3afda54b6cf20224
title: Synchronizing Offline Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_sync_offline_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_sync_offline_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3563c7f7d92f00c8de589c7ab15a787f29bbcc9625403151f4878f5da39a1e9
description: Understand how offline survey responses submitted from a mobile device synchronize with core Salesforce objects.
products:
  - Life Sciences
release: "264"
---
# Synchronizing Offline Responses

Understand how offline survey responses submitted from a mobile device synchronize with core Salesforce objects.

When a user submits a survey from a mobile device, the responses are stored in the Survey Response Offline and the Survey Question Response Offline objects. The Sync Survey Response Offline Records batch job syncs the records with the Survey Response and Survey Question Responses objects. This sync makes sure that the data is accessible for reporting and analysis. The job syncs 50 records at a time.

See [Set Up a Scheduled Flow to Sync Survey Responses](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_link_survey_invitation.htm&release=264.0.0&type=5 "Sync survey responses to Salesforce objects by creating a schedule-triggered flow.").