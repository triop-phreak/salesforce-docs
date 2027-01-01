---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d469a39125bd3f5656a6973355074678da07d70d86bcbab73bb4f90f91dd069
title: Using the Engagement History Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_history_related_list_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_related_list_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61680c54c6f0c3a8be567bcae70fa9d4ca062e981ce7a0e42c363a02376f855b
description: The Engagement History related list includes an activity feed of recent prospect engagement. It appears by default on most of your marketing asset records, but you can also add it to your list email, lead, contact, account, or person account records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Using the Engagement History Related List

The Engagement History related list includes an activity feed of recent prospect engagement. It appears by default on most of your marketing asset records, but you can also add it to your list email, lead, contact, account, or person account records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>All Account
                Engagement Editions</span>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## What’s Included?

- Engagement metrics from all asset types that originate in Account Engagement
- Some automated email activities, depending on where the related list is
- Localization based on your business unit locale setting (or Salesforce, when User Sync is in enabled)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This component doesn’t show filtered visitor activity or activity associated with archived prospects.

![Engagement History related list shows a list of prospect names with the assets and activities they recently interacted with.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_engagement_history_rl_for_assets.png)

## More About Engagement History

To show this activity data on a record, drag the **Engagement History** related list to a tab on your page layout. We recommend placing it on a tab that doesn’t load by default because a long list can affect page load speed.

This related list shows the last 30 days of data and presents different data fields depending on the object that displays it. Available fields for each object are listed in this chart.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82388e125">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82388e128">Available Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e125 ">Account</td>

            <td data-label="Available Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e128 ">
              <ul>
                <li>Prospect</li>

                <li>Asset Name</li>

                <li>Asset Type</li>

                <li>Activity Type</li>

                <li>Activity Date</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e125 ">Lead, Contact, Person Account</td>

            <td data-label="Available Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e128 ">
              <ul>
                <li>Asset Name</li>

                <li>Asset Type</li>

                <li>Activity Type</li>

                <li>Activity Date</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e125 ">List Email, Marketing Form, Marketing Link, Landing Page</td>

            <td data-label="Available Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d82388e128 ">
              <ul>
                <li>Prospect</li>

                <li>Activity Type</li>

                <li>Activity Date</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>