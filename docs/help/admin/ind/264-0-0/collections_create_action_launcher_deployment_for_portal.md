---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c41322b9ff5173268a3d04d65ed2bf30e9861d256f541bad2bdf1b5c9c91b0f
title: Create and Configure Action Launcher Deployment for Collections and Recovery Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_action_launcher_deployment_for_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_action_launcher_deployment_for_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf5ab253d94d70a9c659a652b59c2c4ef909e47dae70bbae48fd223387dc0dc8
description: Create an Action Launcher deployment to include the Collection Plan object, and related actions and flows. Collections specialists can use the actions from the Action Launcher on a collection plan record details page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Configure Action Launcher Deployment for Collections and Recovery Portal

Create an Action Launcher deployment to include the Collection Plan object, and related actions and flows. Collections specialists can use the actions from the Action Launcher on a collection plan record details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8699e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8699e68 ">To create an Action Launcher deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8699e68 ">Industry Service Excellence permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Deployments**.
2. Click **New Deployment**.
3. Name your deployment.
4. From Available Objects, find and select the **Collection Plan** object and add it to Selected Objects.
5. Select the Create Promise to Pay, Capture Collections-Related Interaction, Email, New Note, and Create a Case actions.
6. Save your changes.
7. To help collections specialists launch the actions related to Collections, [add the Action Launcher component to the collection plan Lightning record page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&language=en_US), and select the Action Launcher deployment that you created earlier.