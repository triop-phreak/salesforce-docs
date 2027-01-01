---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ccc951a84a7bd9f2ec6eca48eea5808d3f4018ee5c5901a3a5a9bf49aa0c7f
title: Manage Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_manage_app_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_manage_app_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b353c0ea69baf792b77dbd38a109b7ffa4c3861a639bc329f456d81815e4c1
description: The Templates page lists every available template, including templates that Salesforce provides and custom user-created templates. Use this page to review what a template includes, install templated apps and components, or build and maintain your own templates.
products:
  - Tableau Next
release: "264"
---
# Manage Templates

The Templates page lists every available template, including templates that Salesforce provides and custom user-created templates. Use this page to review what a template includes, install templated apps and components, or build and maintain your own templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50180e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">To view and manage installed templated apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">Tableau Included App Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">To install or refresh templated apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">Tableau Included App Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">To use a Tableau Next templated app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50180e54 ">Tableau Next Included App Business User permission set</td>

          </tr>
        </tbody>
      </table>

## Open the Templates Page

From Setup, in the Quick Find box, enter Templates, then select **Templates** under Templated Apps.

![A Setup search showing the Templated Apps node expanded to App Hub and Templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_setup_search.png)

The list shows the template name, developer name, type and subtype, template version, and the last modified date. Only custom templates have last modified date values.

![The Templates page with a list of available templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_page_list.png)

To filter the list, use the type filter or enter search text. Template types include:

 
| Type | Contents |
| --- | --- |
| `App` | One or more assets, such as Tableau Next workspaces, dashboards, metrics, or visualizations, plus Data 360 data objects, data transforms, semantic models, or calculated insights. An app can include chains that define runtime installation, rules, variables, and configuration layout files. |
| `App/Flow` | A Salesforce Flow template with one flow definition. |
| `Component/Metric` | A Tableau Next metric template with one or more metrics and a semantic model. |
| `Component/Dashboard` | A Tableau Next dashboard template with one dashboard. Optionally includes metrics, visualizations, data transforms, and a semantic model. |
| `Component/Semanticmodel` | A Data 360 semantic model template with one semantic model. Optionally includes data transforms. |
| `Component/Visualization` | A Tableau Next visualization template with one visualization and a semantic model. |

## Tableau Next Apps for Salesforce

The templates provided by Salesforce to install Tableau Next apps appear in the list of templates. These templates have developer names prefixed with sfdc\_internal\_\_. These templates are read-only. App actions include:

- Open Template—view the template's resources and details.
- Preview Template—open a preview window with the template description and preview images.
- Create App—install the template. If the template defines a configuration flow, the flow starts, otherwise installation begins immediately. You must have the correct permissions for the assets the template installs.

For more information, see [Tableau Next Apps for Salesforce](https://help.salesforce.com/s/articleView?id=analytics.tua_tableau_next_apps_for_salesforce.htm&release=264.0.0&type=5 "Provide your teams with curated paths through your data, plus powerful tools for spontaneous, deep explorations. With a Tableau Next App for Salesforce, you have a purpose-built set of analyses and insights about a specific area of your business. Answer pressing questions, predict outcomes, and get recommendations on the next best actions with insights infused directly within the flow of work in Salesforce.").

## Custom Templates

Custom templates are user-created templates. They have developer names that match the template name and a last modified date. Users with template manager permissions can edit these templates. App actions include:

- Edit Template—open the Template Builder to view resources and details and edit the template.
- Preview Template—open a preview window with the template description and preview images.
- Create App—install the template. If the template defines a configuration flow, the flow starts, otherwise installation begins immediately.
- Download Template—download the template's JSON files as a compressed package.
- Delete Template—delete the template. If apps installed from this template exist, you must delete those installed apps first.

## View Template Details

Click a template name to open it in the Template Builder. For Salesforce-provided templates, you see view-only resources, details, chains, and rules.

For custom templates, you can add resources, edit details, view the chains and rules. You update and save, download, and delete custom templates.

![The resources tab for a Salesforce-provided template, listing workspace, semantic model, and visualization assets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_user_template_details.png)

![The details tab for a custom template with template builder functionality.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_edit_details.png)

Use **Create App** to install an app from the template.

For more information on using the Template Builder, see [Create an App Template](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_from_workspace.htm&release=264.0.0&type=5).

## Create and Upload Templates

Use the **Create Template** and **Upload Template** actions to create and update templates.

![The templates page header with the create and upload template menu options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_create_upload_actions.png)

Creating a template opens the Template Builder. For more information, see [Create an App Template](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_from_workspace.htm&release=264.0.0&type=5).

Uploading a template requires a `.zip` file that contains the `AppFrameworkTemplateBundle` package for deployment. This package contains a `package.xml` file, the workspace files, and the template files that define the app and its installation.

Uploading template JSON files with a unique developer name creates a template, while files that use an existing developer name overwrite a template. For more information about working with template JSON files, see the [App Template Framework developer guide](https://developer.salesforce.com/docs/analytics/app-template-framework/guide).