---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c725c8576eeb56c8a63baf470f7911c7079915af8ae3a074db716c6f7ea754c3
title: Fields Available on Salesforce Knowledge Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/knowledge_custom_reports_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.knowledge_custom_reports_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 142c1a69305cfa1fc139e0794b88cedf981cfc20aecb2246dcaa0bb213e8eec5
description: The fields you can use in a knowledge report depend on the type of information you are reporting on.
products:
  - Cross Cloud
release: "264"
---
# Fields Available on Salesforce Knowledge Reports

The fields you can use in a knowledge report depend on the type of information you are reporting on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Salesforce Knowledge is available in <strong>Essentials</strong> and the
              <strong>Unlimited</strong> Edition with Service Cloud.
            </p>
            <p style="margin-bottom:0;">
              <span id="knowledge_custom_reports_fields__knowledge_editions_ph"><a name="knowledge_custom_reports_fields__knowledge_editions_ph"><!-- --></a>Salesforce Knowledge is available for an additional cost in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions. For more
                information, contact your Salesforce representative.</span>
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7573e82">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e82 ">To create or update custom report types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e82 ">Manage Custom Report Types</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e82 ">To create a public reports folder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e82 ">Manage Public Reports </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

The following tables list the available fields by primary object for Salesforce Knowledge reports.

## Fields Available on Article types (Knowledge in Salesforce Classic) Reports

The Article Type primary object allows you to add a secondary object of the article type version.

Article Type Report Primary Object Fields  
| Field | Description |
| --- | --- |
| Archived By | User who archived the article. |
| Archived Date | Date the article was archived. |
| Article Number | Unique number automatically assigned to the article. |
| Article Type ID | The ID associated with the article type. |
| Case Association Count | Number of cases attached to the article. |
| Created By | User who created the article. |
| Created Date | Date the current article version was created. If the article has been published more than one time, Created Date is the latest draft date. To create reports that use the original article creation date, first create a Custom Report Type that joins the Knowledge Article (\_\_ka) and Knowledge Article Version (\_\_kav) objects for a given article type to allow for use of the created date on the record in the Knowledge Article object, rather than the one for the Knowledge Article Version record. |
| Custom fields | Any custom fields created on the article types. Add the article type's version as a secondary object to access any custom fields for the article type. |
| First Published Date | Date the article was originally published. |
| Knowledge Article Version | The article's version number. |
| Last Modified By | User who changed the article most recently. |
| Last Modified Date | Date the article was last changed. The last modified date of a draft article is the time the draft was saved. The last modified date of a published article is time the article was most recently published. |
| Last Published Date | Date the article was last published. |
| Next Review Date | The date when the article must next be reviewed for accuracy. |
| Primary Language | The original language of the article. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Currently you can’t use Knowledge Article Version and Last Modified Date in the same report.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Article Type Report Secondary Object Fields">
        <caption>Article Type Report Secondary Object Fields</caption>
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7573e363">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7573e366">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Archived By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">User who archived the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Article Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">The article type associated with the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">User who created the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Created Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Date the current article version was created. If the article has been published
              more than one time, <samp class="parmname">Created Date</samp> is the latest draft date. To
              create reports that use the original article creation date, first create a Custom
              Report Type that joins the Knowledge Article (__ka) and Knowledge Article Version
              (__kav) objects for a given article type to allow for use of the created date on the
              record in the Knowledge Article object, rather than the one for the Knowledge
              Article Version record.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">Custom fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">
              <p>Any custom fields created on the article types. Add the article type's
                version as a secondary object to access any custom fields for the article
                type.</p>
              <p style="margin-bottom:0;">File fields aren't supported for reports and report types with
                Knowledge.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Is Latest Version</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates if the article is the most recent version. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Is Primary Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the article is not a translation, but the original
              article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Knowledge Article Version ID</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Unique ID automatically assigned to the article translation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">The article's language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Last Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">User who changed the article most recently.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Last Modified Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Date the article was last changed. The last modified date of a draft article is
              the time the draft was saved. The last modified date of a published article is time
              the article was most recently published.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Out of Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the primary article has been updated since this translation was
              published.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Publication Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates whether the article or translation is in progress (draft), published,
              or archived.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Summary</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Description of the article provided by the author.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Title</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">The article's title.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Translation Completed Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Date the translation was completed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Translation Exported Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Date the article was exported for translation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Translation Imported Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Date the translation was imported.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">URL Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Text used as hyperlink for the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Validation Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates if the article is valid or not.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Version Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">The version number of the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Visible in Customer</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the article is published in the Customer Portal.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Visible in Internal App</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the article is published in the internal app (Articles
              tab).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Visible in Partner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the article is published in the partner portal.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e363 ">
              <samp class="parmname">Visible in Public Knowledge Base</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e366 ">Indicates that the article is published in the public knowledge base.</td>

          </tr>
        </tbody>
      </table>

## Fields Available on Knowledge Articles Reports

 
| Field | Description |
| --- | --- |
| Article Number | Unique number automatically assigned to the article. |
| Article Type | The article type associated with the article. |
| Case Association Count | Number of cases attached to the article. |
| Created By | User who created the article. |
| Created Date | Date the current article version was created. If the article has been published more than one time, Created Date is the latest draft date. To create reports that use the original article creation date, first create a Custom Report Type that joins the Knowledge Article (\_\_ka) and Knowledge Article Version (\_\_kav) objects for a given article type to allow for use of the created date on the record in the Knowledge Article object, rather than the one for the Knowledge Article Version record. |
| First Published Date | Date the article was originally published. |
| Is Latest Version | Indicates if the article is the most recent version. |
| Knowledge Article Version ID | Unique ID automatically assigned to the article translation. |
| Last Modified By | User who changed the article most recently. |
| Last Modified Date | Date the article was last changed. The last modified date of a draft article is the time the draft was saved. The last modified date of a published article is time the article was most recently published. |
| Last Published Date | Date the article was last published. |
| Published Version Owner | The user or queue that owns the published version of an article. |
| Summary | Description of the article provided by the author. |
| Title | The article's title. |
| URL Name | Text used as hyperlink for the article. |
| Validation Status | Indicates if the article is valid or not. |
| Version Number | The version number of the article. |
| Visible in Customer | Indicates that the article is published in the Customer Portal. |
| Visible in Internal App | Indicates that the article is published in the internal app (Articles tab). |
| Visible in Partner | Indicates that the article is published in the partner portal. |
| Visible in Public Knowledge Base | Indicates that the article is published in the public knowledge base. |

## Fields Available on Knowledge Article Searches Reports

 
| Field | Description |
| --- | --- |
| Channel | The channel that’s applicable to the article. Possible values are All Channels, Internal App, Customer, Partner, and Public Knowledge Base. |
| Count | The number of article searches applicable to the duration shown (day, month, or year). |
| Cumulative Count | The total number of article searches for the history of the record. |
| Date | Last date on which an article search took place for the record. All rows represent a date, channel, and role combination. |
| Duration | The time period the search count is applied to. Possible values are Daily, Monthly, and Yearly. For example, a record where the Count is 70 and the Duration is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that. |
| Related Role | Name of the role that applies to the record. Each row in the report represents searches per channel per role. |

## Fields Available on Knowledge Article Versions Reports

 
| Field | Description |
| --- | --- |
| Archived By | User who archived the article. |
| Archived Date | Date the article was archived. |
| Article Number | Unique number automatically assigned to the article. |
| Article Type | The article type associated with the article. |
| Case Association Count | Number of cases attached to the article. |
| Created By | User who created the article. |
| Created Date | Date the current article version was created. If the article has been published more than one time, Created Date is the latest draft date. To create reports that use the original article creation date, first create a Custom Report Type that joins the Knowledge Article (\_\_ka) and Knowledge Article Version (\_\_kav) objects for a given article type to allow for use of the created date on the record in the Knowledge Article object, rather than the one for the Knowledge Article Version record. |
| External Reference | The ID of the article in the external system |
| First Published Date | Date the article was originally published. |
| Is External Data | Indicates that the article came in from (or: was sourced from) an external system. |
| Is Latest Version | Indicates if the article is the most recent version. |
| Is Primary Language | Indicates that the article is not a translation, but the original article. |
| Knowledge Article Version ID | Unique ID automatically assigned to the article translation. |
| Language | The article's language. |
| Last Modified By | User who changed the article most recently. |
| Last Modified Date | Date the article was last changed. The last modified date of a draft article is the time the draft was saved. The last modified date of a published article is time the article was most recently published. |
| Date the article was last published. | Date the article was last published. |
| Next Review Date | The date when the article must next be reviewed for accuracy. |
| Primary Language | The original language of the article. |
| Out of Date | Indicates that the primary article has been updated since this translation was published. |
| Owner | The user or queue that owns a published, draft, or archived version of an article. |
| Publication Status | Indicates whether the article or translation is in progress (draft), published, or archived. |
| Summary | Description of the article provided by the author. |
| Title | The article's title. |
| Translation Completed Date | Date the translation was completed. |
| Translation Exported Date | Date the article was exported for translation. |
| Translation Imported Date | Date the translation was imported. |
| URL Name | Text used as hyperlink for the article. |
| Validation Status | Indicates if the article is valid or not. |
| Version Number | The version number of the article. |
| Visible in Customer | Indicates that the article is published in the Customer Portal. |
| Visible in Internal App | Indicates that the article is published in the internal app (Articles tab). |
| Visible in Partner | Indicates that the article is published in the partner portal. |
| Visible in Public Knowledge Base | Indicates that the article is published in the public knowledge base. |

## Fields Available on Knowledge Article Views Reports

You can add up to six of these eight fields.

 
| Field | Description |
| --- | --- |
| Channel | The channel that’s applicable to the article. Possible values are All Channels, Internal App, Customer, Partner, and Public Knowledge Base. |
| Count | The number of article views applicable to the duration shown (day, month, year). |
| Cumulative Count | The total number of article views for the history of the record. |
| Date | Last date on which an article view took place for the record. All rows represent a date, channel, and role combination. |
| Duration | The time period the search count is applied to. Possible values are Daily, Monthly, and Yearly. For example, a record where the Count is 70 and the Duration is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that. |
| Related Role | Name of the role that applies to the record. |
| Score | The article's average view rating. Scores take into account a half-life calculation. Every 15 days, if an article has not been viewed its average rating moves up or down. This calculation ensures that over time, older or outdated articles don't maintain artificially high or low ratings compared to newer, more frequently viewed articles. |
| Total Views | Number of times a published article has been viewed. |

## Fields Available on Knowledge Article Votes Reports

 
| Field | Description |
| --- | --- |
| Channel | The channel that’s applicable to the article. Possible values are All Channels, Internal App, Customer, Partner, and Public Knowledge Base. |
| Count | The number of article votes applicable to the duration shown (day, month, year). |
| Cumulative Count | The total number of article votes for the history of the record. |
| Date | Last date on which an article vote took place for the record. All rows represent a date, channel, and role combination. |
| Duration | The time period the search count is applied to. Possible values are Daily, Monthly, and Yearly. For example, a record where the Count is 70 and the Duration is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that. |
| Related Role | Name of the role that applies to the record. |

## Fields Available on Knowledge Keyword Search Reports

Knowledge Keyword Search reports are designed for use with the Salesforce Knowledge in Salesforce Classic data model. These reports include searches from the Knowledge One widget.

 
| Field | Description |
| --- | --- |
| Channel | The channel that’s applicable to the article. Possible values are All Channels, Internal App, Customer, Partner, and Public Knowledge Base. |
| Count | The number of keyword searches applicable to the duration shown (day, month, year). |
| Date | Last date on which a keyword search took place for the record. All rows represent a date, channel, and role combination. |
| Duration | The time period the search count is applied to. Possible values are Daily, Monthly, and Yearly. For example, a record where the Count is 70 and the Duration is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that. |
| Found | Indicates whether the keyword shown was found during a search of the knowledge base. |
| Keyword | Search term used to search published articles in the knowledge base. |

## Fields Available on Knowledge Search Activity Reports

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7573e2103">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7573e2106">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Average Click Rank</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The order in which the article appeared in search results when results are
              sorted by relevance and when readers clicked it from the list of results.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Channel</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The channel that’s applicable to the article. Possible values are
              <samp>All Channels</samp>, <samp>Internal
                App</samp>, <samp>Customer</samp>,
              <samp>Partner</samp>, and <samp>Public Knowledge
                Base</samp>.
            </td>

          </tr>

          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Clicked Article Title</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The title of the clicked article taken when the search results are sorted by
              relevance by the reader.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Duration</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">
              <p>The time period the search count is applied to. Possible values are
                <samp>Daily</samp>, <samp>Monthly</samp>, and
                <samp>Yearly</samp>. For example, a record where the Count is 70
                and the Duration is Monthly indicates that 70 searches took place over the past
                month. Totals are aggregated daily for the current month, monthly from the past full
                month through the past full year, and yearly beyond that.
              </p>
              <p style="margin-bottom:0;">Activity totals are
                collected nightly and aren’t in real time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The language filter that’s applied to the reader’s search.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Number of Results</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The number of search results that were returned for the search term. If
              Duration is also included, this value is aggregated based on the time period
              specified.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Number of Searches</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The number of searches for the duration that’s shown (day, month, or
              year).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Number of Users</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The number of individual users who clicked the article.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Search Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The date of the search.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2103 ">
              <samp class="parmname">Search Term</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7573e2106 ">The first 100 characters of the search term that was used to search published
              articles in the knowledge base.</td>

          </tr>
        </tbody>
      </table>