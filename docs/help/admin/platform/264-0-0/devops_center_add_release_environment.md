---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0eeacc34f8a72fe6caa8baaf9eebc11b29a8431e451c4ccb83986390ab3a13e
title: Add a Release Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_add_release_environment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_add_release_environment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c77e46be978d98d0c58a80a42bcafcf767decdc5aa3b02f1787febc2cf2adb
description: Connect your production org as the release environment in Lifecycle Center. Every project requires one release environment and at least one development environment.
products:
  - Salesforce Platform
release: "264"
---
# Add a Release Environment

Connect your production org as the release environment in Lifecycle Center. Every project requires one release environment and at least one development environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31292e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31292e90 ">To add a release environment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31292e90 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks.

- Make sure that team members who deploy to production are users in the production org.
- Make sure that you have the production org login credentials ready.

1. Go to the Pipelines tab, and select your pipeline.
2. Locate the Production stage in your pipeline.
3. Click **Connect Environment**.
    
    ![Connect Environment option in the Production stage in the pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_connect_release_environment.png)
4. In the **Add Environment** window, enter an environment name and environment type.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_tip.png)
    
    Tip For the release environment, select the environment type as **Production Org**.
5. Click **Connect**.
6. Log in to your production org, and authorize the connection.
    
    Your release environment appears on your pipeline.
    
    ![Connected production environment in pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_connected_release_environment.png)

Next, add at least one development environment so that your team can start making changes. See [Add Development Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_development_environments.htm&release=264.0.0&type=5 "Add source-tracked development environments for team members in Lifecycle Center. You can add a development environment manually from the pipeline, or automatically when your team members commit changes from DX Inspector.").

#### See Also

- [Add Development Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_development_environments.htm&release=264.0.0&type=5 "Add source-tracked development environments for team members in Lifecycle Center. You can add a development environment manually from the pipeline, or automatically when your team members commit changes from DX Inspector.")
- [Lifecycle Center Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_environments_overview.htm&release=264.0.0&type=5 "Environments are the Salesforce orgs, such as sandboxes, scratch orgs, or production orgs, connected to your Lifecycle Center pipeline. Lifecycle Center uses different environment types for development, pipeline stages, and release.")