---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e186990eb87d3a6a16d4d0a9043a0a77043247dec1bc5e06f5b7d235fcaf0a93
title: Recruitment Flows in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_slack_recruitment_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b7406b1095466e4dec41854a3ba718839f0a1d4db5305def8056b512a703546
description: Three prebuilt recruitment flows are available in your org after you complete the prerequisites. Clone and customize them for other objects.
products:
  - Public Sector
release: "264"
---
# Recruitment Flows in Public Sector

Three prebuilt recruitment flows are available in your org after you complete the prerequisites. Clone and customize them for other objects.

To customize a flow, clone it, make your changes, and activate the cloned version. For example, you can change the object from Recruitment Requisition to another Talent Recruitment Management object, such as Application Form. After you activate the cloned flow, create a quick action to launch it.

If the recruitment flows aren't visible in your org, ensure you've completed the [Recruitment Slack Collaboration Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_prerequisites.htm&release=264.0.0&type=5 "Set up the required connections, permissions, and Slack channel configurations before your team can collaborate on recruitment in Slack."), including steps 2 and 3 in [Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US).

## Create Recruitment Requisition Slack Channel

Creates a Slack channel for a recruitment requisition record.

## Add Participants to Recruitment Requisition Slack Channel

Salesforce adds a user to the Slack channel when someone creates or updates the recruitment requisition record.

## Add User Collection to Recruitment Requisition Slack Channel

Adds Salesforce users who are record participants to the Slack channel associated with the record. Validates the Slack channel and user IDs before adding the participants.