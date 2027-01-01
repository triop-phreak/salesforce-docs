---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2211cb688dba567f9f83ad50cc9c7e64fafee68e9139e43e7014d08a5948e68c
title: Set Up Recruitment Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_recruitment_campaigns_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ed0a0eaab69a71e4120d554702afba59216e72969bcd0c553fcd900085d50e
description: Use Salesforce Go to set up Recruitment Campaigns. Configure Talent Recruitment Management, including consent collection from applicants, Marketing Cloud Next Initial Setup, deploy data kits, set up lead sourcing, and configure the campaign flow so you can deliver personalized campaigns.
products:
  - Public Sector
release: "264"
---
# Set Up Recruitment Campaigns

Use Salesforce Go to set up Recruitment Campaigns. Configure Talent Recruitment Management, including consent collection from applicants, Marketing Cloud Next Initial Setup, deploy data kits, set up lead sourcing, and configure the campaign flow so you can deliver personalized campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116323e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116323e38 ">To turn on features in Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116323e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116323e38 ">To view Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116323e38 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important The Deploy Data Streams stage is unavailable if the Configure Marketing Site and Update Org Settings (or Enable Setup Permission) actions are in progress in Marketing setup. For workaround details, see the [Marketing Setup using Salesforce Go Fails on the "Create CMS Workspace and CMS Site" step](https://help.salesforce.com/s/issue?id=a02g700000AT73ZAAT) knowledge article.

1. Click the gear icon, or from Setup, select **Salesforce Go**.
2. Search for and select **Recruitment Campaigns**.
3. Turn on **Recruitment Campaigns**.
4. Complete the configuration steps.

- **[Set Up Lead Sourcing](https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_lead_sourcing.htm&release=264.0.0&type=5)**  
    Automatically generate lead records for applicants associated with a recruitment posting. Recruiters can then track sourcing activity and candidate engagement per hiring initiative.
- **[Add the Outbound Engagement Component to the Home Page](https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_outbound_engagement.htm&release=264.0.0&type=5)**  
    Add the Outbound Engagement component to the Talent Recruitment Management Home page so recruiters can create candidate engagement campaigns.