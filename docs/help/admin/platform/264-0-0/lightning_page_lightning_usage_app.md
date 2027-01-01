---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d122ff5e62c89a1fb9d8f089dcb3d6a51bdf0f2f1c01d5b5d86fe173f217fb6
title: Gain Insight About Page Performance with the Lightning Usage App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_page_lightning_usage_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_page_lightning_usage_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b039a0efb7e651b709877041a50b612091139768ff46d4f19cc15b66705066
description: See how your Lightning pages are performing and understand the data in the Lightning Usage App. The Lightning Usage App shows you the most used pages in your org and their page load time by browser or by page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Gain Insight About Page Performance with the Lightning Usage App

See how your Lightning pages are performing and understand the data in the Lightning Usage App. The Lightning Usage App shows you the most used pages in your org and their page load time by browser or by page.

### Required Editions

To open the Lightning Usage App, from the App Launcher, select **Lightning Usage App**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
            Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Page Names in the Lightning Usage App

In the Lightning Usage App, under Page, the tables list Lightning pages by page name. Use this glossary to understand some of the page names for page types in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Salesforce groups similar page types for the same object together in the Lightning Usage App. For example, the Opportunity object has two Lightning record pages. Results for both pages are grouped as Opportunity Record in the Lightning Usage tables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33295e120">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33295e123">Example Page Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33295e126">Page Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e120 ">Record</td>

            <td data-label="Example Page Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e123 ">Account Record</td>

            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e126 ">An object’s record home page.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e120 ">Record List</td>

            <td data-label="Example Page Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e123 ">Account Record List</td>

            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e126 ">
              <p>An object list view in a standard app or a Lightning Console App.</p>
              <p style="margin-bottom:0;">Record List can also refer to a Task list on the Task home page. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e120 ">Related List</td>

            <td data-label="Example Page Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e123 ">Account Related List</td>

            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e126 ">An expanded related list page for an object. To view the expanded related list,
              users click <strong class="uicontrol">View All</strong> from the related list on a record
              page.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e120 ">Search</td>

            <td data-label="Example Page Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e123 ">Account Search</td>

            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e126 ">Search results for a specific object.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e120 ">one:recordActionWrapper</td>

            <td data-label="Example Page Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e123 ">Account one:recordActionWrapper</td>

            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d33295e126 ">The window that appears when users select an action for an object.</td>

          </tr>
        </tbody>
      </table>

## See Performance Data for Your Most Used Pages

You can see how your pages are performing in the Lightning Usage App. It shows you the most used pages in your org and their page load time by browser or by page.

Use the Slowest Desktop Record Pages table in the Lightning Usage App to see which desktop record pages could use some tweaking to run faster. It lists the desktop record pages with a median loading time, called Experienced Page Time (EPT), of 4 seconds or longer.

The table lists the page name (1), developer name (2), and number of views (3). Click **View** (4) to open the record page in Lightning App Builder and view the Record Page Performance Analysis results.

![The Slowest Desktop Pages table on the Lightning Usage App page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_236_lightning_usage_app.png)

## Page Performance for Lightning Console Apps

Salesforce measures page performance using Experienced Page Time (EPT). EPT is a metric that calculates how long it takes for a page to load into a state that a user can meaningfully interact with. In the Lightning Usage App, performance for Lightning pages in Salesforce console apps can differ from Lightning pages in standard apps.

Salesforce console apps let you open multiple records at a time, with related records opened in subtabs under the original record. If a user opens record tabs in a Salesforce console app, the page reloads more quickly each time the user navigates back to an open tab. As a result, the average EPT for that page appears to be lower in the Lightning Usage App. If a page loads in less than 150 milliseconds, it’s filtered out of the page performance results in the Lightning Usage App.

## Considerations for Lightning Usage App Tables

Keep these considerations in mind when viewing tables in the Lightning Usage App.

- Monthly tables show results for the last complete month rather than the last 30 days. For example, if you view a monthly report on May 20, you see results from April 1 through April 30. On June 1, you can see results from May.
- Daily results in the Lightning Usage App are sometimes outdated by several days. Each day, the Lightning Usage App runs jobs on usage data from the previous day. Results from that day appear in the Lightning Usage Apps tables only after the jobs complete.