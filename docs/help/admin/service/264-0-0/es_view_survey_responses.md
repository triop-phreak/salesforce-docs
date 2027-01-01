---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2ee05e09eac4e9c06b55de0e6d9aa8551a43999b8bab463b2f6280864814355
title: Create a Report and Dashboard to View Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_view_survey_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_view_survey_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b73036b9bfc22500c57272939aad65f8deb50720f82df6832c013b7f1d86202d
description: To view the case closure survey responses, create a report type and then create a report and dashboard.
products:
  - Service Cloud
release: "264"
---
# Create a Report and Dashboard to View Survey Responses

To view the case closure survey responses, create a report type and then create a report and dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56005e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">To create and update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">Report Builder OR Report Builder (Lightning Experience)</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">To create a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56005e55 ">Drag-and-Drop Dashboard Builder</td>

          </tr>
        </tbody>
      </table>

1. Create a report type.
    
    In object relationships, select Case as the primary object. Relate the case object to the Survey Subjects object. Then, relate the Survey Subjects object to the Survey Responses object. See [Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US).
2. Create a report by using the new report type.
    
    See [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US).
3. Create a dashboard by using the new report.
    
    See [Build a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_build.htm&type=5&language=en_US).