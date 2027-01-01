---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e0ae36347bbcec49bcc8765292f5f0c5ab216719fbd3f9e1b72bbb0d47c6ce3
title: Report on File Search Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/search_file_activity_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.search_file_activity_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c50a2f28e77a9267eccb6918e0df9c007cecd502ea5a12ae9d05be7e9cf407a
description: Use a report to determine the top 300 search term queries for file searches and to identify which content is missing or needs to be renamed based on users’ search terms and the click-rank.
products:
  - Cross Cloud
release: "264"
---
# Report on File Search Activity

Use a report to determine the top 300 search term queries for file searches and to identify which content is missing or needs to be renamed based on users’ search terms and the click-rank.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: both Salesforce Classic and
              Lightning Experience</p>
            <p style="margin-bottom:0;" id="search_file_activity_report__edition_info"><a name="search_file_activity_report__edition_info"><!-- --></a>Salesforce Files available in: <strong>All</strong> Editions,
              except Customer Portals</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56710e57">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">To create or update custom report types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">“Manage Custom Report Types”</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">To create a public reports folder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">“Manage Public Reports”</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">To run the File Search Activity report:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56710e57 ">“Run Reports” AND “View All Data” OR “Content Administrator”. Users with “Manage
            Library” for the library don’t need the “View All Data” or “Content Administrator”
            permissions to run the report.</td>

        </tr>
      </tbody>
    </table>

Limitations and Considerations

- Reports generate within 72 hours.
- Based on relevancy, your report only shows up to 300 results daily and up to the past 30 days of the current month. See [How Search Results are Ordered](https://help.salesforce.com/s/articleView?id=ai.search_relevancy.htm&type=5&language=en_US). .
    - After a new month, past daily data aggregates to the top 300 results per month for the current year. After a new year, past monthly data aggregates to the top 300 results per year.
- The File Search Activity report isn't supported in certain high-security Salesforce environments with enhanced data protection controls, such as Government Cloud and Hyperforce EU Operating Zone. No alternative is available.

Custom report types are the only way to make reports about file search activity available for your users—Salesforce does not provide sample file search activity reports or a standard report folder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Activity totals are collected nightly and aren’t in real time.

## Primary Object for File Search Activity Report

When you create a custom report type, select **File Search Activity** for the **Primary Object**.

## Available File Search Activity Report Fields

The following table lists the available fields for File Search Activity reports.

 
| Field | Description |
| --- | --- |
| Average Click Rank | The order in which the file appeared in search results when users clicked it from the list of results. |
| Average Number of Results | The number of search results that were returned for the search term. If Duration is also included, this value is aggregated based on the time period specified. |
| Duration | The time period the search count is applied to. Possible values are Daily, Monthly, and Yearly. For example, a record where the Count is 70 and the Duration is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that. |
| Language | The language filter that’s applied to the user’s search. |
| Number of Searches | The number of searches for the duration that’s shown (day, month, or year). |
| Number of Users | The number of individual users who clicked the file. |
| Search Date | The date of the search. |
| Search Terms | The first 100 characters of the search term that was used to search published files. |

#### See Also

- [Access to Report Folders](https://help.salesforce.com/s/articleView?id=analytics.access_report_folders.htm&release=264.0.0&type=5 "Folder access is controlled by permissions. Users must have certain permissions to access public, hidden, or shared report folders.")
- [Creating and Editing Folders](https://help.salesforce.com/s/articleView?id=experience.collab_files_document_folders.htm&type=5&language=en_US)
- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&release=264.0.0&type=5 "When you have questions about your Salesforce data, like “How much revenue did we earn in the South East last quarter?”, “Which lead source is generating the most closed opportunities?”, or “What is the average age of all open cases?”, build a report to get the answers.")