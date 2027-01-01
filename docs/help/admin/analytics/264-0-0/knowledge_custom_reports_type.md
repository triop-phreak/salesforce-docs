---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2f684e8ffe3209acd0f9e320d9ceef6296814240bf298852226e05caca8b99
title: Create a Report Type for Article Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/knowledge_custom_reports_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.knowledge_custom_reports_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891c096cf998190e99f3dc09c8ae19a062441aa3938af33eff11aefbff3e4db9
description: Create a custom report type to report on Salesforce Knowledge article data.
products:
  - Cross Cloud
release: "264"
---
# Create a Report Type for Article Reports

Create a custom report type to report on Salesforce Knowledge article data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Salesforce Knowledge is available in <strong>Essentials</strong> and <strong>Unlimited</strong>
                Editions with Service Cloud.</p>
              <p style="margin-bottom:0;">Salesforce Knowledge is available for an
                additional cost in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and
                <strong>Developer</strong> Editions. For more information, contact your Salesforce
                representative.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8750e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e81 ">To create or update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e81 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e81 ">To create a public reports folder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e81 ">Manage Public Reports </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Report Types then select **Report Types**.
2. Click **New Custom Report Type**.
    
    See [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US).
3. In the Primary Object dropdown menu, select the article-related object you want to report on.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.333333333333336%">
              <col style="width:33.33333333333333%">
              <col style="width:44.333333333333336%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8750e153">Primary Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8750e155">Related Objects</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8750e157">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e153 ">Knowledge (Lightning Knowledge)</td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e155 ">
                  <ul>
                    <li>Knowledge Versions </li>
                    <li>Feed: Knowledge</li>
                  </ul>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e157 ">
                  <p>Compare information, such as creation dates, audience visibility, and the
                    number of associated cases across record types. To access history and custom
                    fields, add Knowledge Versions as a secondary object. </p>
                  <p style="margin-bottom:0;">If you changed the name
                    of your knowledge base, the custom label shows here.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e153 "><span id="knowledge_custom_reports_type__kbreport_articles"><a name="knowledge_custom_reports_type__kbreport_articles"><!-- --></a>Knowledge Articles</span></td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e155 ">
                  <ul>
                    <li>Knowledge Article Versions</li>
                    <li>Article View Statistics</li>
                    <li>Article Vote Statistics</li>
                    <li>Case Article<ul>
                        <li>Articles</li>
                        <li>There are many additional relationships from Case Article, including
                          Work Orders and Case Comments.</li>
                      </ul>
                    </li>
                  </ul>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e157 ">Report on information about individual published articles, such as their
                  creation date and published channels. When you build this custom report type,
                  you can include article view statistics, article vote statistics, and case
                  associations. In reports using the Knowledge Articles primary object, each
                  article has five records (rows), one for each channel (All Channels, Internal
                  App, Customer, Partner, and Public Knowledge Base).</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e153 "><span id="knowledge_custom_reports_type__kbreport_version"><a name="knowledge_custom_reports_type__kbreport_version"><!-- --></a>Knowledge Article Versions</span></td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e155 ">
                  <ul>
                    <li>Article View Statistics</li>
                    <li>Article Vote Statistics</li>
                    <li>Case Article<ul>
                        <li>Articles</li>
                        <li>There are many additional relationships from Case Article, including
                          Work Orders and Case Comments.</li>
                      </ul>
                    </li>
                  </ul>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e157 ">Compare information about individual versions and translations, such as
                  their creation date, published channels, and number of associated cases. If you
                  choose this custom report type, you can also include article view and vote
                  statistics.</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e153 "><span id="knowledge_custom_reports_type__kbreport_arttypes"><a name="knowledge_custom_reports_type__kbreport_arttypes"><!-- --></a>Article types (Knowledge in Salesforce
                    Classic)</span></td>
                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e155 ">
                  <ul>
                    <li><var>Article Type</var> Versions<p>You can then choose a
                        relationship to <var>Article
                          Type</var>_DataCategorySelection.</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e157 ">
                  <p>Compare information, such as creation dates, published channels, and number
                    of associated cases, for your custom article type, such as an FAQ. To access
                    version history and custom fields, add the article type’s version as a
                    secondary object.</p>
                  <p style="margin-bottom:0;">If you have multiple article types, each is listed
                    separately, for example FAQs, Issues, and Procedures.</p>
                </td>
              </tr>
            </tbody>
          </table>Report types for the search, view, vote, and version history objects don’t have secondary relationships.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Report Types for Search, Views, Votes, and Version History">
            <caption>Report Types for Search, Views, Votes, and Version History</caption>
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8750e241">Primary Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8750e243">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_search_activity"><a name="knowledge_custom_reports_type__kbreport_search_activity"><!-- --></a>Knowledge Search Activity</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">
                  <ul>
                    <li>Analyze the number of searches per day, month, or year for each channel
                      and language.</li>
                    <li>For each search, see the date, ID, and title of the article that was
                      clicked.</li>
                    <li>See which keywords users are looking for in your knowledge base. </li>
                    <li>For each keyword, see the average number of results, and articles that
                      appear in the search results.</li>
                    <li>For each article, see the average number of clicks, and unique users who
                      clicked it.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_keyword"><a name="knowledge_custom_reports_type__kbreport_keyword"><!-- --></a>Knowledge Keyword Search</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">See which keywords users are looking for in your knowledge base. Keyword
                  data is only available for Salesforce Classic.</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_versionhistory"><a name="knowledge_custom_reports_type__kbreport_versionhistory"><!-- --></a>Article Version History</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">Compare information about individual article versions, such as their
                  creation dates, published channels, and number of associated cases.</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_views"><a name="knowledge_custom_reports_type__kbreport_views"><!-- --></a>Knowledge Article Views</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">Analyze the number of views per day, month, or year for each channel and
                  role.</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_votes"><a name="knowledge_custom_reports_type__kbreport_votes"><!-- --></a>Knowledge Article Votes</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">Analyze the number of votes per day, month, or year for each channel and
                  role.</td>
              </tr>
              <tr class="">
                <td data-label="Primary Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e241 "><span id="knowledge_custom_reports_type__kbreport_searches"><a name="knowledge_custom_reports_type__kbreport_searches"><!-- --></a>Knowledge Article Searches</span></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8750e243 ">
                  <p>Analyze the number of searches per day, month, or year for each channel and
                    role. Searches aren’t differentiated between internal and external, and all
                    searches are logged as Internal App. Searches in Experience Cloud sites aren’t
                    checked.</p>
                  <p style="margin-bottom:0;">Knowledge Article Searches’ report results are limited to searches
                    performed using Classic Knowledge.</p>
                </td>
              </tr>
            </tbody>
          </table>
4. Complete the required fields and click **Save**.
    
    In the Store in Category dropdown menu, we recommend choosing **Customer Support Reports** or **Other Reports**. This category is where users find the custom report type on the Reports tab.
5. Make your choices on the Define Report Records Set page.
6. Click **Save**.
7. As needed, remove, and rearrange fields from your report layout.
    
    To learn which fields are available on each primary object, see [Fields Available on Salesforce Knowledge Reports](https://help.salesforce.com/s/articleView?id=analytics.knowledge_custom_reports_fields.htm&release=264.0.0&type=5 "The fields you can use in a knowledge report depend on the type of information you are reporting on.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note An article’s score is calculated slightly differently in the API than it is in a custom report. We recommend standardizing on one or the other and not attempting to use both.

Limitations and Considerations

- Reports generate within 72 hours.
- Based on relevancy, your report only shows up to 300 results daily and up to the past 30 days of the current month. See [How Search Results are Ordered](https://help.salesforce.com/s/articleView?id=ai.search_relevancy.htm&type=5&language=en_US).
    - After a new month, past daily data aggregates to the top 300 results per month for the current year. After a new year, past monthly data aggregates to the top 300 results per year.
- Fields and custom report types are supported for Knowledge Search Activity. See [Fields Available on Salesforce Knowledge Reports](https://help.salesforce.com/s/articleView?id=analytics.knowledge_custom_reports_fields.htm&type=5&language=en_US).
- You can add and remove fields in custom reports. See [Design the Field Layout for Reports Created from Your Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US).
- The Knowledge Search Activity report isn't supported in certain high-security Salesforce environments with enhanced data protection controls, such as Government Cloud and Hyperforce EU Operating Zone. No alternative is available.