---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7aca71a588f5e0c3fb7ef4d48995309d40524b69e393d57f3479b9e798a4c73
title: Troubleshooting Record Matching for Einstein Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_related_record_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_related_record_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80d1075a508d64c2d3c76e9e28b54d2cfd177510ebe674605ddfa7008bdb480
description: Check common issues as you troubleshoot record matching issues.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Troubleshooting Record Matching for Einstein Conversation Insights

Check common issues as you troubleshoot record matching issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

## Not seeing related record match to existing record

Users can only see a matched related record if they have the necessary permissions. Users without access to a matching opportunity won’t see it as a related record.

## Multiple opportunities match same email

For voice calls, if multiple opportunities are associated with the same email address, ECI selects the opportunity with the most recent Last Modified date.

For video calls, ECI selects the opportunity with the highest number of opportunity contact role participants. If there is still a tie, ECI selects the opportunity with the most recent Last Modified date.

## Prospect joins call as guest without email address provided

When a customer joins a video meeting as a guest, the provider typically only sends the participant’s entered name, with no email available for matching.

However, if [Einstein Activity Capture and calendar sync](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US) is enabled, we will also attempt to match this participant using calendar invites. If an email on the invite corresponds to a record, then a participant name can be matched to that record even if the participant joined the meeting as a guest.

## New opportunity not matched after a call

The related record is not automatically updated later if a call already has a related record. This includes opportunities created after a call is made. ECI attempts to find a match for a call each day for 7 days after the call is made, but only for calls without an existing related record. This applies to video call participants as well.