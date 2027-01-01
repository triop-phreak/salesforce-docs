---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 242cfcdaf64e9adf68ce58cb7b84af818a60e4b4c1788d8ea9fd14a146726fcd
title: Considerations for Using the Salesforce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa137a9da96b0717d7ee2615b6cf877dadad9d05920b3be4f78aa3b67be491dd
description: Before you set up or unpause your connector, review considerations such as syncing fields and prospects, mapping users, and other setup tasks.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using the Salesforce Connector

Before you set up or unpause your connector, review considerations such as syncing fields and prospects, mapping users, and other setup tasks.

## General

- You can have only one Salesforce connector per business unit.
- To view Account Engagement data in a clickjack-enabled Salesforce org, create a clickjack protection–compatible Visualforce page.
- To enable person account syncing, contact Salesforce Customer Support.
- When you import prospects into Account Engagement, the records sync with Salesforce. Unassigned prospects sync, but records aren’t created when there’s no matching email address in Salesforce.
- Syncs can occur as often as every 2 minutes. A larger volume of data takes longer to sync. If you‘re seeing slower sync times, contact Salesforce Customer Support.

## Connector Version 2

The following applies when using Connector version 2.

- When your Account Engagement business unit is provisioned, the connector is created in a paused state. Before unpausing the connector to begin syncing, review the settings and configure Marketing Data Sharing if you want to use it. Records don’t sync until the connector is unpaused. Prospects can be manually synced with **Sync with CRM** on a prospect record, or **Send to Pardot** on a lead or contact record.
- The integration user has access to all records that can sync between the two systems. To control which records are shared, set up Marketing Data Sharing. If you don’t want to use Marketing Data Sharing, you can change the connector user to a user with your preferred permissions. For details, see [Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5 "The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.").
- If you link multiple business units to one Salesforce org, you can’t use the integration user unless you’re also using Marketing Data Sharing

## Syncing Fields Between Systems

- Salesforce updates to prospect fields can trigger automation rules in Account Engagement, if those rules are related to the updated fields.
- Prospects that are assigned to a user in Account Engagement are created as a lead when the prospect isn’t syncing with a record in Salesforce.

## Mapping Users

Map Account Engagement users with assigned prospects to Salesforce users before syncing. If a prospect’s assigned user isn’t mapped to a Salesforce user, the prospect is assigned to the Salesforce connector user.

## Syncing Prospects

- Account Engagement syncs on the individual level, not the company level.
- Records sync based on the CRM ID field. If a prospect doesn’t have a corresponding Salesforce record, Account Engagement creates a lead to sync with.
- If a prospect record doesn’t have a CRM ID and a record with the same email address exists in Salesforce, Account Engagement syncs to the record. If there are multiple records in Salesforce with the same email address as the prospect, Account Engagement syncs with the first record it finds.

## Syncing Prospect Activity and Email

- Account Engagement activities, such as page views, form completions, site searches, and emails, appear in the Prospect Activities window in the prospect’s CRM record. However, only emails are created as a CRM activity or task.
- List emails and one-to-one emails are recorded in the activity section of a CRM record.
- Email syncing is controlled in the connector settings.

## Syncing Opportunities

- Opportunity activities are included in the default scoring (+50 points for created opportunity, –100 points for lost opportunity). When the connector is enabled, prospect scores update accordingly. Score updates can affect automation or lead assignment rules already in place.
- If you don’t use opportunities in Salesforce, you can request to disable opportunity syncing. Contact Salesforce Customer Support for help.
- If Salesforce has duplicate records, the activity iframe appears in all the records. However, the Account Engagement data fields appear only in the synced record.

#### See Also

- [Syncing Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_syncing_between_pardot_and_salesforce.htm&release=264.0.0&type=5 "When syncing prospects between Account Engagement and Salesforce, changes to prospect records are pushed to Salesforce, and information from Salesforce records is pulled into the corresponding fields on prospect records. Syncing occurs every 2–4 minutes.")
- [Opportunity Syncing with Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_opportunity_syncing.htm&release=264.0.0&type=5 "A Salesforce opportunity tracks pending or actual revenue from a sale. After you set up the Salesforce connector, your Salesforce opportunities become available in Account Engagement for ROI reporting. This feature is available as part of the connector, and doesn’t have to be enabled.")