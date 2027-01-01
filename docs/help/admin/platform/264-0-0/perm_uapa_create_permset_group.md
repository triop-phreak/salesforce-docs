---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf939fae8f41989f02536f1e768ad8ea232b286c92735792629f83e4f038490
title: Create a Permission Set Group with the User Access and Permissions Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_create_permset_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_permset_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2867941efc4066f890c90ad0ed525200fc9cedba91d80f6d9c3dfb96747d2018
description: Create a permission set group with the User Access and Permissions Assistant using the User Access and Permissions Assistant app.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Permission Set Group with the User Access and Permissions Assistant

Create a permission set group with the User Access and Permissions Assistant using the User Access and Permissions Assistant app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42967e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42967e56 ">To use the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42967e56 ">API Enabled AND Assign Permission Sets AND Customize Application AND Manage Custom
              Permissions AND Manage Profiles and Permission Sets AND Manage Session Permission Set
              Activations AND View Roles and Role Hierarchy AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42967e87">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42967e87 ">To access the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42967e87 ">User Access &amp; Permissions Assistant Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

1. In the User Access and Permissions Assistant, select **Manage**.
2. Click **Create Permission Set Group**.
3. Enter a label and an API name. The API name auto-populates.
4. Optionally, enter a description, and click **Next**.
5. From the Available Permission Sets, select the permission sets to add to the group, then click **Next**.
6. Click **Finish**.

Users are added to a permission set group when the group status is Updated.