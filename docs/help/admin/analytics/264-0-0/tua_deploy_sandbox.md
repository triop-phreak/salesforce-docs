---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a438a1da077dff14289ba3bcb660c1423e5e05208adc21c9f6bd8e56286b9025
title: Deploy Tableau Next Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_deploy_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17b0ec959148f46c381410ae224770bb370082d10763b15e1f3ecf7d3e077195
description: Deploy Tableau Next workspaces, visualizations, and dashboards from your sandbox org to other sandbox orgs and your production Data 360 home and companion orgs using change sets. You can also deploy Tableau Next and Data 360 assets from sandbox to production home orgs using data kits. Using sandboxes allows you to develop, test, and train without compromising the data and apps in your production org. Using change sets and data kits for deployments moves the customizations you created and tested in your sandbox directly to your production org. Use the Metadata API to deploy Tableau Next Data Apps from a sandbox org to a production org.
products:
  - Tableau Next
release: "264"
---
# Deploy Tableau Next Assets

Deploy Tableau Next workspaces, visualizations, and dashboards from your sandbox org to other sandbox orgs and your production Data 360 home and companion orgs using change sets. You can also deploy Tableau Next and Data 360 assets from sandbox to production home orgs using data kits. Using sandboxes allows you to develop, test, and train without compromising the data and apps in your production org. Using change sets and data kits for deployments moves the customizations you created and tested in your sandbox directly to your production org. Use the Metadata API to deploy Tableau Next Data Apps from a sandbox org to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46077e51">&nbsp;</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46077e53">Home Sandbox Orgs</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46077e56">Companion Sandbox Orgs</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e51 ">Deployment Options for Tableau Next Assets</td>

          <td data-label="Home Sandbox Orgs" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e53 ">
            <p>Use Metadata API capabilities such as change sets or Salesforce CLI</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Add assets in a data kit</p>
          </td>

          <td data-label="Companion Sandbox Orgs" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e56 ">Use Metadata API capabilities such as change sets or Salesforce CLI</td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e51 ">Deployment Options for Semantic Models and Other Data 360 Assets</td>

          <td data-label="Home Sandbox Orgs" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e53 ">Use Metadata API capabilities such as change sets or Salesforce CLI</td>

          <td data-label="Companion Sandbox Orgs" class="slds-cell-wrap" style="vertical-align:top;" headers="d46077e56 ">Sync Data 360 assets from the home org</td>

        </tr>
      </tbody>
    </table>

![Diagram describing metadata flow between sandbox orgs and productions orgs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/TableauNext_MetadataFlowchart_ALT_030926_zh.png)

You can also deploy Tableau Next assets using other standard Metadata API tools, like the Salesforce CLI. For more information on developer tools, see the [Tableau Next ISV/Developer Guide](https://developer.salesforce.com/docs/analytics/tableau-next-isv-dev/guide/tn-deploy-assets.html).

## Tableau Next in a Sandbox

A sandbox is a copy of your Salesforce org that you can use for development, testing, and training without compromising the data and apps in your production org. Tableau Next sandboxes are the same as Data 360 sandboxes. Data 360 sandboxes contain only metadata. No data is replicated when you provision Data 360 in a sandbox, even in partial copy and full copy sandboxes.

Use a sandbox to:

- Test changes against copies of your production data and users.
- Provide a training environment.
- Test AppExchange packages or integrations.
- Isolate customization and development work from your production environment until you’re ready to deploy changes.

For more information, see [Data 360 in a Sandbox Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm&language=en_US).

To create a sandbox with Tableau Next, follow the steps on [Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&language=en_US). Then, enable Tableau Next and create your analytics assets in the sandbox.

## Deployment Considerations for Change Sets and Data Kits

Most Tableau Next workspaces, visualizations, and dashboards depend on semantic models for their data. You can’t deploy semantic models and Tableau Next assets in a single change list. You must deploy semantic models using data kits.

Data 360 companion orgs don’t support data kits, meaning you can only deploy semantic models and other Data 360 assets to home orgs. To deploy Tableau Next assets in a companion org, first deploy your semantic models to your home org. Next, validate that the home org syncs the semantic models to the companion orgs. Then, deploy your Tableau Next assets to the companion orgs using a change set.

You can’t deploy data kits containing Tableau Next assets from on a higher major release version, such as preview sandboxes, to target orgs (production or non-preview sandbox) on a lower major release version. Make sure that your sandbox org is on the same release version as your target org before creating the data kit.

- You can deploy within the same major release from a lower minor version to a higher minor version.
- You can deploy within the same major release from a higher minor version to a lower minor version.
- You can deploy from a lower major release to a higher major release, which supports backward compatibility and automated upgrade processes.
- **You can’t deploy from a higher major release to a lower major release.**

For more information about sandbox previews, see [What are Preview and Non-Preview Sandboxes?](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_preview.htm&language=en_US) and [Salesforce Sandbox Preview Instructions](https://help.salesforce.com/s/articleView?id=000391927&type=1&language=en_US).

- **[Deploy Tableau Next Assets with Change Sets](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_changeset.htm&release=264.0.0&type=5)**  
    Deploy your Tableau Next workspaces, visualizations, and dashboards using an outbound change set to your target home and companion orgs.
- **[Deploy Tableau Next Assets in a Data Kit](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_datakit.htm&release=264.0.0&type=5)**  
    Deploy your Tableau Next workspaces, visualizations, and dashboards to your target home org with a data kit. Data 360 semantic models, the primary data source for Tableau Next assets, must be deployed to target home orgs using data kits.
- **[Add and Deploy Verified Queries with a Tableau Next Data Kit](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_verified_queries_data_kit.htm&release=264.0.0&type=5)**  
    Add verified queries to a Tableau Next data kit, deploy the kit with the semantic model, and confirm each question's status in the target org.

#### See Also

- [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&language=en_US)
- [Use CLI to Deploy Changes from a Sandbox to Data 360](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-deploy_data_kit_using_cli.html)