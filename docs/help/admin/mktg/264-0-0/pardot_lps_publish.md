---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30b0f4a1eb9ff406eda3530de45a6a264ad33299036022a49ad0a8a3f0f863d2
title: Publish an Enhanced Landing Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lps_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d5e535a47b3388847144c06134c40fa537011f4b49517c09763979e620ccea8
description: When you finish designing an enhanced landing page, you can publish it to the web. Before publishing, add settings such as vanity URL, unpublish redirect URL, and search engine indexing on the landing page record.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Publish an Enhanced Landing Page

When you finish designing an enhanced landing page, you can publish it to the web. Before publishing, add settings such as vanity URL, unpublish redirect URL, and search engine indexing on the landing page record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55594e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">To edit a builder landing page record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">Access Drag-And-Drop Builder</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">To publish a landing page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">
              <p><span>Account Engagement Administrator or Marketing
                  role</span></p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">A custom user role that includes View and Create/Edit on Landing Pages</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">To unpublish a landing page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55594e56 ">
              <p><span>Account Engagement Administrator or Marketing
                  role</span></p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">A custom user role that includes View and Delete on Landing Pages</p>
            </td>

          </tr>
        </tbody>
      </table>

When you create or edit an enhanced landing page, the content and settings are saved but not published. Some of the fields are validated when you click Publish. To finalize your landing page or make changes available online, you must publish or republish the landing page.

1. In Account Engagement Lightning App, open a builder landing page record.
2. Preview the landing page on the Content tab.
3. In the toolbar, click **Publish**.
4. On the Publish window, click **Publish**.
    
    Review and resolve any validation errors.

After you publish a landing page for the first time, the Public Link field is populated and the Status is updated to Published. To view your page online, paste the public link into your browser.

Engagement History metrics for landing pages include builder landing page metrics. You can use the Source field to filter statistics.