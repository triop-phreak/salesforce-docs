---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9301dad94b2a1b2fc45eba92fa83fe7711eb4c54b0edcbf0138560db71f70d2b
title: Download Your App Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_build_app_template_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 522a8d99d61e6de3dad92beb7fba657b2dff64ff73670e5bbf3fe767594b008c
description: Download your Tableau Next app template to add customizations with variables, rules, and chains for installation flow. The downloaded template is a Salesforce package that you can deploy and install in other orgs.
products:
  - Tableau Next
release: "264"
---
# Download Your App Template

Download your Tableau Next app template to add customizations with variables, rules, and chains for installation flow. The downloaded template is a Salesforce package that you can deploy and install in other orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40553e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40553e54 ">To view, create, and edit Tableau Next templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40553e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For more information on deploying templates and customizing template files, see the [App Template Framework developer guide](https://developer.salesforce.com/docs/analytics/app-template-framework/guide).

1. On the Templates page, select the template you want to download.
2. To download the template, click **Download**.
    
    ![The Download action for a template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_download_template.png)

The download is a `.zip` file that contains the `AppFrameworkTemplateBundle` package for deployment. This package contains a `package.xml` file, the workspace files, and the template files that define the app and its installation.