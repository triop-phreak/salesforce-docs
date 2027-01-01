---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dae3fc2c4782834a80a693d149d65919fe86eff34dc7cc129e79faa4e57bc0fe
title: Analyze Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_analyze_permset_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_permset_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 445a0495b19a90d14275cb27faff67d1e4393af2757756e7b4e073bcfad4ddc9
description: Find details about permission set groups using the User Access and Permissions Assistant app.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Analyze Permission Set Groups

Find details about permission set groups using the User Access and Permissions Assistant app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14121e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14121e56 ">To use the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14121e56 ">API Enabled AND Assign Permission Sets AND Customize Application AND Manage Custom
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14121e87">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14121e87 ">To access the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14121e87 ">User Access &amp; Permissions Assistant Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

1. In the User Access and Permissions Assistant, select Permissions Analyzer.
2. In the Analyze by picklist, select **Permission Set Groups**.
3. For each permission set group that you want to analyze, select View Details.
    1. To view all permissions associated with the permission set group, select **Combined Permissions**. Filter by enabled or muted permissions, or both.
    2. To view details about the permission sets included in the permission set group, select **Permission Sets**.
    3. To view users who are assigned this permission set group and details about them, select **Assigned Users**.