---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c34f8c2b39d76d18dbdbbef3b6efea7eaedb1c493e57ca30b9234a6e5c17d538
title: Use a Standard Action Launcher Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_ootb_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_ootb_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c21f7e58939336af676055593515e0683cab3d808f44edcee04d2407ae3a4e40
description: Save the time and effort to configure Action Launcher for your contact center agents. The deployments come preconfigured with context objects, actions, and frequently used actions that you can easily modify to meet your business requirements.
products:
  - Manufacturing
release: "264"
---
# Use a Standard Action Launcher Deployment

Save the time and effort to configure Action Launcher for your contact center agents. The deployments come preconfigured with context objects, actions, and frequently used actions that you can easily modify to meet your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3191e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3191e80 ">To use a standard Action Launcher deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3191e80 ">Industry Service Excellence permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Action Launcher**.
    
    The Standard Deployments section shows the standard deployments that are available for use.
2. Select the deployment that you want to use in Action Launcher.
    
    You can view the details of a deployment by clicking the deployment's name. The details include the API name, type, context, and frequently used action indicator of the actions in the deployment.
3. Click **Use Deployment**.
    
    The deployment is added to the Action Launcher Deployment section. To modify the deployment, see [Edit an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.edit_an_action_launcher_deployment.htm&type=5&language=en_US). To delete the deployment, see [Delete an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.delete_an_action_launcher_deployment.htm&type=5&language=en_US). When you delete a standard deployment, the deployment is removed from the Action Launcher Deployment section and added to the Standard Deployments section. The modifications made to the deployment are lost.