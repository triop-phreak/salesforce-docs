---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f209cfe7c62db3d6d61ab105776f686e83e355a5d3ab26d084236da8783c970
title: Deploy Your Builder Central App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_deploy_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_deploy_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8afdb1dd1b9702473b759125bd5cf475b0c5c465db2c25bc87569725c869958e
description: After you preview and test your app, deploy it to a target sandbox or production org. Deploy to a sandbox to keep testing, or to production to make your app available to users.
products:
  - Platform
release: "264"
---
# Deploy Your Builder Central App

After you preview and test your app, deploy it to a target sandbox or production org. Deploy to a sandbox to keep testing, or to production to make your app available to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1347e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1347e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
        </tbody>
      </table>

Before you deploy, complete these tasks.

- Review [Builder Central Limitations](https://help.salesforce.com/s/articleView?id=platform.builder_central_limitations.htm&release=264.0.0&type=5 "Builder Central is generally available, but Preview is a beta feature. Keep these limits in mind as you build.") and [Builder Central Best Practices](https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5 "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.").
- Make sure that your target org includes the features and licenses that your app or agent uses.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_important.png)

Important You can't undo or roll back a deployment. Before you deploy to a production org, review the list of changes, including any changes that overwrite existing metadata in the target org.

You build and publish your app in your source org. As you work, the agent saves your progress in the app's draft, and publishing makes that draft live in your source org. When you deploy, Builder Central copies your published changes to the target org, which is the sandbox or production org that you select. Builder Central deploys only metadata. It doesn't turn on features or assign licenses in the target org.

Builder Central combines the changes that you published since your last deployment into a single list. If the same metadata changes more than once, the list includes only its latest version. For example, if the agent creates a custom field in one session and you change its label in a later session, the list includes the field with the new label.

Start the deployment from the chat (1) or from the Publish menu (2).

![Builder Central with the chat outlined, and the open Publish menu with the Deploy to another org option outlined.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/builder_central_deploy_options.png)

Open Builder Central, and then open the app that you want to deploy.

## Deploy from Chat

1. In the chat, ask the agent to deploy your app.
    
    For example, "Deploy my app to a sandbox so my team can test it." If you have unpublished changes, the agent asks you to publish them to your source org first.
2. When the agent asks where to deploy, select your target org, and then select **Submit**.
    
    The list shows only orgs that you connected for deployment.
3. To use an org that isn't in the list, select **Connect a New Org**.
    1. For the target org type, select **Production Org** or **Sandbox**, and then select **Submit**.
    2. Select **Sign In**, log in to the target org, and approve access.
    3. Return to the chat, and then select **Done**.
4. Review the deployment summary, and then select **Deploy**.

## Deploy with the Publish Menu

1. Select **Publish**, and then select **Deploy to another Org**.
2. In the Deploy Changes window, select the target org.
3. To use an org that isn't in the list, select **Connect a New Org**.
    1. Select **Production Org** or **Sandbox**, and then enter an org alias.
    2. Select **Sign In**, log in to the target org, and approve access.
4. Select **Next**.
5. Review the deployment summary, and then select **Deploy**.

## Verify Your Deployment

Builder Central notifies you when the deployment starts and when it finishes. How long it takes depends on what you're deploying. When the deployment finishes, open the target org and test your app to confirm that it works as expected.

If the deployment fails, Builder Central applies none of your changes to the target org. Ask the agent what failed, and then ask it to fix the problem. Publish the fix if needed, and then deploy again. For details, see [Monitor Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_monitoring.htm&type=5&language=en_US).