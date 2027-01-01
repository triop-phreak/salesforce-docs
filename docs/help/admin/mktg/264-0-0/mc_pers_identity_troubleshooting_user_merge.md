---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db17d13030b7bdfcc4df4801ffbb8e378880a8afa29c93b7c0ef2ad429fb2e5c
title: Troubleshoot User Merges in the Identity System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_troubleshooting_user_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_troubleshooting_user_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29bc1d3d09b7f619fbc928b7d0d6e49651bb458a65e0aac899916ed7c0eb905f
description: If you’ve confirmed that your Personalization identity system is configured correctly but users aren’t merging as expected, review these tips and considerations.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Troubleshoot User Merges in the Identity System

If you’ve confirmed that your Personalization identity system is configured correctly but users aren’t merging as expected, review these tips and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74569e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74569e38 ">To configure the identity system:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74569e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Users can only merge one time per visit, regardless of how many devices they’re active on. A “visit” starts from the first page view and ends after the user reaches 30 minutes of inactivity on the site. For example, if a user visits a homepage for the first time, exits, and then returns to the site 29 minutes later, the page views are still considered to be part of the first visit.

- Review these help topics about user merging to confirm whether the behavior you’re experiencing is expected: [Merge User Profiles](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_user_profile_merging.htm&release=264.0.0&type=5 "One of Personalization’s key goals is to identify each of your customers with a Unified Customer Profile so that you can provide unique personalized experiences. However, as users engage with your various channels, it’s possible to end up with multiple user profiles for the same person. When identity data comes from different sources, Personalization uses specific identifiers to attempt to merge that data into a Unified Customer Profile. There’s no way to split a merged user profile.") and [Merging Logic in the Salesforce Interactions SDK](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_web_sdk_merging_logic.htm&release=264.0.0&type=5 "One of Personalization’s key goals is to identify each of your customers with a Unified Customer Profile so that you can provide unique personalized experiences. However, as users engage with your various channels, it’s possible to end up with multiple user profiles for the same person. The Marketing Cloud Personalization module of the Salesforce Interactions SDK supports anonymous and named user profiles by using a first-party cookie to track user behavior on your website. A user profile can transition from anonymous to named based on the setup of the identity types in your Salesforce Interactions SDK.").
- Configure Identity Attributes before collecting any data in your implementation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you have collected attribute values before turning an attribute type into an Identity Attribute type, the existing values aren’t considered identities.
- After you configure your implementation and begin to collect data, don’t change the attribute an identity type is mapped to. This type of change can corrupt both the old and new identity types, and existing identity claims for involved identities become useless.
- During implementation testing, user records might not merge as you expect, especially across many devices or with events from multiple sources that occur at once. The frequency of events from many channels or different identities can cause merges for single users, which are common in testing scenarios.