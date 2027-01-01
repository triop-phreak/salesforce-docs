---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9aed32466ec873e2aa48b5ad466849e5c8e3a6b72b17d282f32d434c711da5f
title: Campaign Member Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_customize_member_status_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_customize_member_status_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815c73b44d4bcdb41ad5269708a8111b2f94bf26740dacdc5cfd9abd8472d267
description: Campaigns can help you monitor prospects as they interact with your marketing assets. After a person or an account is added as a campaign member, users can apply a member status that reflects their recent activity. To allow users to create a member status at any time, a Salesforce admin must add a related list to campaign records.
products:
  - Sales Cloud
release: "264"
---
# Campaign Member Statuses

Campaigns can help you monitor prospects as they interact with your marketing assets. After a person or an account is added as a campaign member, users can apply a member status that reflects their recent activity. To allow users to create a member status at any time, a Salesforce admin must add a related list to campaign records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21887e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21887e73 ">To create, edit, or delete campaign member statuses:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21887e73 ">
            <p>Read and Edit on campaigns</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in
              User Detail</p>
          </td>

        </tr>
      </tbody>
    </table>

## Planning for Campaign Member Statuses

Before you start using campaign member statuses, think about your campaign types and which statuses you want to include for each type. For example, statuses for an event can include Invited, Registered, and Attended. Do you want to include Declined or No Show? For consistency, we recommend that you create a single set of campaign member statuses for each type of campaign that you run. Document the statuses for internal use.

To allow users to create their own campaign member statuses, an admin adds the Campaign Member Statuses related list to campaign records.

## Using the Campaign Member Status Field

From a campaign’s Campaign Member Statuses related list, users can create a status, select a default status, and indicate whether the status is considered a response. Salesforce tallies response records together in the Responses in Campaign field.

When someone interacts with your campaign, their member status doesn’t change automatically. After you create campaign member statuses, you can apply a status to campaign member records manually, in bulk, or with Account Engagement automation tools.

You can use the Campaign Member Status field to filter and sort your campaign data. For example, target your audiences based on campaign member status, or generate reports to track RSVPs or awareness.

## Updating Campaign Member Statuses

If you plan to use campaign member status as a filtering mechanism in reporting or automation, don’t edit the available member statuses and their settings. If you change the status value or its response setting, it can cause problems where the status is in use and trigger statistics recalculation throughout your reports.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip To encourage consistency, document your default campaign statuses for internal users. You can also use the Clone with Related tool to copy a campaign and its member statuses the next time you create a similar campaign.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)
- [Field Handling for Cloning Campaigns with Related Records](https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_considerations.htm&release=264.0.0&type=5 "The Clone with Related operation saves campaign field values and relationships to available asset records. Some fields are altered during the clone process, such as the new campaign and asset IDs. Some fields can’t be duplicated, and appear blank on the new campaign or asset records.")