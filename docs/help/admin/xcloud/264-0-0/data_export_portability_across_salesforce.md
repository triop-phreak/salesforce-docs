---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7ae8c96ade51c2d58ef26c805a187bdcb54ff853ca16dfbcf8b483eac570f42
title: Data Export and Portability Across Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_export_portability_across_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_export_portability_across_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b73e454e6fc3a3d269b89fa9c29b5aa1a23ac24bcdb86d6431bc8945146ae9fa
description: Export customer-related data, so that you can work toward compliance with various data protection and privacy regulations.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Export and Portability Across Salesforce

Export customer-related data, so that you can work toward compliance with various data protection and privacy regulations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.075055187637975%">
        <col style="width:77.92494481236204%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21370e53">Product or Service</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21370e56">How to Honor Customer Requests</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Sales Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Service Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Experience Cloud Sites</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Extract customer data by using any of these methods. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_users_UserActivities.htm" target="_blank">User Activity, Export</a></li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_missions_user_activities_export.htm" target="_blank">Missions User Activity, Export</a></li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Use Data Loader</a></li>

            </ul>
            <p>To extract content from Chatter posts, consider these methods. See:</p>
            <ul>
              <li>Find and export feed elements and feed comments by using Connect REST API.</li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Use Data Loader</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.cms_export_content.htm&amp;language=en_US" target="_blank">Export Content from Salesforce CMS</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Marketing Cloud Engagement</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_re_contact_data_portability.htm&amp;type=5&amp;language=en_US" target="_blank">Contact Data Portability Report</a>.</p>
            <p>Additional
              processing considerations:</p>
            <ul>
              <li>Extract other data not related to contacts. For example, extract the data that
                you established within Marketing Cloud Engagement. See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_a_data_extract_activity.htm&amp;language=en_US" target="_blank">Data Extract Activity</a>.</li>

              <li>Use the appropriate data extracts to create static CSV files. You can extract
                contact information to your FTP server or through a download.</li>

              <li>If you need a custom extract or report to comply with specific regulations, such
                as the GDPR, specify your requirements in your request for service.</li>

              <li>Reports and extracts exclude details from deleted and restricted contacts.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">B2C Commerce</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Access and export data associated with customer Commerce Cloud sites by using
              Salesforce APIs and declarative, click-based functionality. See:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_overview_of_the_import_export_process.htm&amp;language=en_US" target="_blank">Overview of the Import/Export Process in B2C
                  Commerce</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_object_cheatsheet.htm&amp;language=en_US" target="_blank">Import and Export Object Cheatsheet in B2C
                  Commerce</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_data_portability.htm&amp;type=5&amp;language=en_US" target="_blank">Data Portability</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_file_formats.htm&amp;type=5&amp;language=en_US" target="_blank">File Formats in B2C Commerce</a></li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Data Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Query and export data through the API. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/dc-sql-query-apis.html" target="_blank">Data Cloud SQL Query APIs</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_portability_c360_audiences.htm&amp;type=5&amp;language=en_US" target="_blank">Data Access and Export for Data Cloud</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Agentforce</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Query and export data through the API. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/dc-sql-query-apis.html" target="_blank">Data Cloud SQL Query APIs</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_portability_c360_audiences.htm&amp;type=5&amp;language=en_US" target="_blank">Data Access and Export for Data Cloud</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Education Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Financial Services Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Health Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Account Engagement</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer and prospect data. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/marketing/pardot/guide/export-v5.html" target="_blank">Export API Overview</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_export_prospects.htm&amp;language=en_US" target="_blank">Export Prospects</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21370e53 ">Heroku</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer data in various formats for Heroku Postgres plans. See:</p>
            <ul>
              <li><a href="https://devcenter.heroku.com/articles/dataclips" target="_blank">Sharing Query Results with Dataclips</a></li>

              <li><a href="https://devcenter.heroku.com/articles/heroku-postgres-backups" target="_blank">Heroku PGBackups</a></li>

              <li><a href="https://devcenter.heroku.com/articles/heroku-postgres-import-export#export" target="_blank">Exporting Heroku Postgres Databases</a></li>

              <li><a href="https://devcenter.heroku.com/categories/heroku-connect" target="_blank">Heroku Connect</a></li>

            </ul>
            <p style="margin-bottom:0;">You can also request full copies of sensitive data submitted to Heroku Services
              by visiting <a href="https://help.heroku.com" target="_blank"><u>Heroku Support</u></a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p><a href="https://devcenter.heroku.com/articles/logging" target="_blank">Heroku Logplex</a> collates and routes log messages, and doesn’t
              store log data on a long-term basis. Logplex keeps a minimum number of lines of
              consolidated logs that expire after 1 week. You can choose to drain logs to a
              third-party drain service or implement your own log drain.</p>
            <p>You can configure log
              capture at the space level instead of the app level by using <a href="https://devcenter.heroku.com/articles/private-space-logging" target="_blank"><u>Private Space Logging</u></a>. That way, you can forward
              all log events from applications and Heroku system services in the space to a single
              external log capture destination.</p>
            <p style="margin-bottom:0;">When using the Shield Private Spaces feature
              Private Space Logging, logs aren’t stored within Heroku Services.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Automotive Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Manufacturing Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Tableau</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Extract Tableau data. See:</p>
            <ul>
              <li><a href="https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm" target="_blank">Export Data from Tableau Desktop</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=001456736&amp;type=1&amp;language=en_US" target="_blank">How to get data source details without opening
                  data source in Tableau Desktop</a></li>

              <li><a href="https://help.tableau.com/current/pro/desktop/en-us/extracting_TDE_API.htm" target="_blank">Tableau Hyper API</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Communications Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Nonprofit Cloud for Grants Management and Case Management</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer data by using Data Loader or third-party Extract, Transform, Load
              (ETL) tools. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=sfdo.cm_data_portability.htm&amp;language=en_US" target="_blank">Data Portability for Case Management</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=sfdo.gm_data_portability.htm&amp;language=en_US" target="_blank">Data Portability for Grants
                  Management</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Salesforce Backup</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_export.htm&amp;language=en_US" target="_blank">Export Data from a Backup</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Salesforce Shield</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Revenue Cloud Billing</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Salesforce Order Management</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Loyalty Management</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer data by using Data Loader or third-party Extract, Transform, Load
              (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</p>
            <p>Retrieve member
              and program information. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_management_apis.htm" target="_blank">Loyalty Management Business APIs</a></li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_api_overview.htm" target="_blank">Loyalty Management Standard Objects</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Consumer Goods Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer data by using Data Loader or third-party Extract, Transform, Load
              (ETL) tools, or with the Integration API. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a></li>

              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.cgcloud_rtr_dev_guide.meta/cgcloud_rtr_dev_guide/rtr_integration_api_introduction.htm" target="_blank">Export Data with the Integration API</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Referral Marketing</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Marketing Intelligence</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>See:</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_export_create.htm&amp;language=en_US" target="_blank"><u>Create a Database Export</u></a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_request.htm&amp;language=en_US" target="_blank"><u>Requesting Data Access and
                    Export</u></a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">CRM Analytics</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>Export customer data by using Data Loader or third-party Extract, Transform, Load
              (ETL) tools. And export data from CRM Analytics to a remote system. See:</p>
            <ul>
              <li><a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_output_connectors.htm&amp;language=en_US" target="_blank">Output Connectors</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Media Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Slack</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">See <a href="https://slack.com/help/articles/204897248-Guide-to-Slack-import-and-export-tools" target="_blank">Guide to Slack import and export
              tools</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Own Software</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">
            <p>See:</p>
            <ul>
              <li><a href="https://support.owndata.com/s/article/Scheduled-Export-of-Data-42859" target="_blank">Scheduled Export of Data</a></li>

              <li><a href="https://support.owndata.com/s/article/Export-to-S3-Bucket-41710" target="_blank">Export to S3 Bucket</a></li>

              <li><a href="https://support.owndata.com/s/article/Export-to-Azure-41714" target="_blank">Export to Azure</a></li>

              <li><a href="https://support.owndata.com/s/article/Export-from-Archive-CSV-to-Download-41707" target="_blank">Export from Archive CSV to Download</a></li>

              <li><a href="https://support.owndata.com/s/article/Exporting-a-Backup-to-an-SQL-Database-48252" target="_blank">Exporting a Backup to an SQL Database</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Net Zero Cloud</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export customer data by using Data Loader or third-party Extract, Transform, Load
            (ETL) tools. See <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data from Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Service Cloud Voice</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">See <a href="https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm&amp;language=en_US" target="_blank">Export Conversation Transcripts</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e53 ">Privacy Center</td>

          <td data-label="How to Honor Customer Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d21370e56 ">Export data that’s stored in a Privacy Center retention store. See <a href="https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_privacy_center.htm&amp;type=5&amp;language=en_US" target="_blank">Access External Data with the Salesforce Connect
              Adapter for Privacy Center</a>.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Data Deletion: Delete Personal Data](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion.htm&release=264.0.0&type=5 "Get guidance on deleting personal data as you comply with various data protection and privacy regulations. We give you examples of common customer requests and things to consider. That way, you can determine how to best comply with the regulations that apply to your company.")
- [Consent Management: Track Customer Consent and Honor Opt-Out Requests](https://help.salesforce.com/s/articleView?id=xcloud.consent_management.htm&release=264.0.0&type=5 "Track your customers’ approval for how your company interacts with them. Comply with customer requests to opt-out of sharing their personal information with third parties. To help you assess your compliance with data protection and privacy regulations, we give you examples of common customer requests. And we provide details to help you determine the best way to comply with the regulations that apply to your company.")
- [Restriction of Processing: Restrict How to Process Personal Data](https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing.htm&release=264.0.0&type=5 "Prevent the processing of your customers’ data when situations require you to do so. We give guidance on how to restrict forms of data processing. That way, you can work toward complying with the laws that are important to your company.")
- [Data Access and Portability: Give Customers Their Data when They Want It](https://help.salesforce.com/s/articleView?id=xcloud.data_portability.htm&release=264.0.0&type=5 "Export customer-related data when customers request it, so that you can work toward complying with various data protection and privacy regulations. We give you examples of common customer requests and things to consider when you evaluate your compliance with the regulations that apply to you.")
- [Privacy Center: Satisfy Customer Requests and Data Privacy Laws](https://help.salesforce.com/s/articleView?id=xcloud.about_privacy_center.htm&release=264.0.0&type=5 "Honor customer requests on how their sensitive data is handled, and manage components of data privacy laws like the General Data Protection Regulation (GDPR). Use the Privacy Center app to create unique policies, manage requests, and monitor the status and results of scheduled jobs.")
- [Legacy Privacy Center: Satisfy Customer Requests and Data Privacy Laws](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center.htm&release=264.0.0&type=5 "Manage components of data privacy law such as the General Data Protection Regulation (GDPR), and fulfill customer requests on how their personally identifiable information (PII) is stored, deleted, and transferred.")
- [Use Preference Manager to Gather Communication Preferences](https://help.salesforce.com/s/articleView?id=xcloud.preference_center_about.htm&release=264.0.0&type=5 "As privacy law continues to define individual data rights and data use regulations, it’s important to establish consent with your customers. Use the Preference Manager app within Privacy Center to meet regulatory requirements and build trust with your customers. Securely capture their preferences for how, why, and when you can contact them.")
- [Policy Center: Control Data Security and Management Policies](https://help.salesforce.com/s/articleView?id=xcloud.policy_center_intro.htm&release=264.0.0&type=5 "Policy Center is your home for creating and managing different policy types across the Salesforce platform.")