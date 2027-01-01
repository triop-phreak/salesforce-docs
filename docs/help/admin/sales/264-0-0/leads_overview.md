---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9037d6380f0c0e033fd37a2d73b35459fb40012f3cb840fdb0767911c5b5fa83
title: Leads List View Home
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c44ac399aee8ff2cdc1e0de913dbf936bf56b14bf9d9adf4b31b99d232301963
description: Click the Leads tab to show the Leads List View or the Lead Intelligence View. Use the Leads List View to see a basic list of leads without advanced filtering or insights. For an enhanced view into leads, use the Lead Intelligence View.
products:
  - Sales Cloud
release: "264"
---
# Leads List View Home

Click the Leads tab to show the Leads List View or the Lead Intelligence View. Use the Leads List View to see a basic list of leads without advanced filtering or insights. For an enhanced view into leads, use the Lead Intelligence View.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31805e86">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">To view the Leads tab:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">Read on leads</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">To view leads:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">Read on leads</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">To create leads:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31805e86 ">Create on leads</td>

        </tr>
      </tbody>
    </table>

Note these things about navigating and using the Leads List View in Lightning Experience. To go to the list view home from the Intelligence View, click **List View**.

- Select a view to broaden or narrow what’s shown on the page. The page layout and your field-level security settings determine the fields that you see in the list view.
    - All Open Leads. All your open, assigned leads that you can see in your user hierarchy.
    - My Unread Leads. Your assigned leads that you haven’t viewed or edited. This list only includes records that you own.
    - Recently Viewed Leads. The leads that you’ve viewed, with the most recently viewed lead listed first. This list includes records that you own and that other users in your user hierarchy own.
    - Today’s Leads. The leads created today.
- To view the leads in a queue, select that queue list from the dropdown list. For each queue your Salesforce admin creates, Salesforce adds a corresponding queue list view. The org-wide sharing model for an object determines the access that users have to that object’s records in queues.
    - Public Read/Write/Transfer: Users can view and take ownership of records from any queue.
    - Public Read/Write or Public Read Only: Users can view any queue but only take ownership of records from queues of which they’re a member or, depending on sharing settings, if they’re higher in the role or territory hierarchy than a queue member.
    - Private: Users can only view and accept records from queues of which they’re a member or, depending on sharing settings, if they’re higher in the role or territory hierarchy than a queue member.Regardless of the sharing model, users must have the “Edit” permission to take ownership of records in queues of which they’re a member. Salesforce admins, users with the “Modify All Records” object-level permission for Cases or Leads, and users with the “Modify All Data” permission, can view and take records from any Case or Lead queue regardless of their membership in the queue.
- To define your own list view, select New from the List View Controls menu (the small gear icon on the page).
- To manage leads, use inline editing capabilities and individual actions to update single leads. Or, select multiple leads to update statuses and to perform other quick actions.

## What’s Different in Salesforce Classic

The list view in Salesforce Classic is arranged differently and offers some different options.

- If your Salesforce admin has enabled Quick Create, you can add a lead using the Quick Create area in the sidebar on the leads home page. You can also click New next to the Recent Leads section to create a lead.
- Leads about reports are available in the Reports section. To generate a summary list of your leads, complete the information in the Summary Section and run the summary report.
- To manage your leads, select any of the options in the Tools section.
- If leads are shared with external contacts via Salesforce to Salesforce, choose one of the list views under **Leads from Connections** to view leads that your business partners have shared with you.