---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0eba69cecc76932efc355c37b47d20f65b5dd01b49ea8d85b9df31f9f5b8dc7
title: Action Launcher Creation and Configuration for Einstein Autofill (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_autofill_create_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_create_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98d9804245a72e86b2c7c37b0e3b7887dd935bdf5962f2d004f3bd11303ac18f
description: To give your users quick access to the Einstein Autofill feature, configure the Action Launcher on the record page where the deployment is created. Action Launcher doesn't directly launch, deploy, or search for the Einstein Autofill feature; instead, it launches the Omniscript that embeds the Autofill component. If you already have an Action Launcher deployment, you can add the Omniscript to it.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Action Launcher Creation and Configuration for Einstein Autofill (Beta)

To give your users quick access to the Einstein Autofill feature, configure the Action Launcher on the record page where the deployment is created. Action Launcher doesn't directly launch, deploy, or search for the Einstein Autofill feature; instead, it launches the Omniscript that embeds the Autofill component. If you already have an Action Launcher deployment, you can add the Omniscript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Einstein Autofill in their Salesforce org through supported editions, add-ons, and permissions.">View product and edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d762e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d762e49 ">To create and configure an Action Launcher deployment:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d762e49 ">Industry Service Excellence permission set</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d762e49 ">To give users access to Omniscripts:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d762e49 ">Omnistudio Admin permission set</td>
          </tr>
        </tbody>
      </table>

- To configure an Action Launcher deployment and add the Einstein Autofill Omniscript to the account record page, see [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_autofill-264-0-0-production-enus/5ca49737-6c10-4ff1-b3fa-dbfd3d4dbefb/images/icon_tip.png)
    
    Tip To generate autofill recommendations, open the form from the Voice Call or Messaging Session record page.