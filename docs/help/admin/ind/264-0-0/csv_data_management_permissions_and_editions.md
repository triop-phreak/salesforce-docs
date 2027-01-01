---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03957bff29a760c7eb7fe84a8c634dfdf19627f342ab947adcb91f213406c3e7
title: CSV Data Management Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/csv_data_management_permissions_and_editions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.csv_data_management_permissions_and_editions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d8bdeda0b5411f4995418acca3aea0948306f291c034099affc7f77a62f2172
description: Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# CSV Data Management Editions and Permissions

Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Automotive Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Experience Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Net Zero Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with a Revenue Lifecycle Management license in Sales Cloud and Service Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Unified Catalog</td></tr></tbody></table>

## Required Permissions

Access to these permission sets and permissions depends on the products and licenses in your org. Assign these permission sets to your users based on their needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.181818181818183%">
          <col style="width:18.181818181818183%">
          <col style="width:27.27272727272727%">
          <col style="width:36.36363636363637%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d610e194">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d610e197">Included User Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d610e200">Available In These Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d610e203">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e194 ">CSV Basic Data Import</td>

            <td data-label="Included User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e197 ">Basic CSV Data Import</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d610e200 ">
              <ul>
                <li>Automotive Cloud</li>

                <li>Education Cloud</li>

                <li>Manufacturing Cloud</li>

                <li>Net Zero Cloud</li>

                <li>Nonprofit Cloud</li>

                <li>Revenue Lifecycle Management</li>

                <li>Unified Catalog</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e203 ">Import CSV data into a single Salesforce object in one
              process.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e194 ">CSV Advanced Data Import</td>

            <td data-label="Included User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e197 ">Advanced CSV Data Import</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d610e203 ">Import CSV data into multiple Salesforce objects
              simultaneously.</td>

          </tr>
        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permissions. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

After you assign the permission set to users, you must manually [make the CSV file import option visible in existing orgs](https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&release=264.0.0&type=5 "Even after you assign a permission set to users, the CSV File Import tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-csv_data_import-264-0-0-production-enus/527f65f2-28cd-446b-8276-8884cc3ad2dc/images/icon_note.png)

Note

You can face issues while uploading a CSV file if the Query Non Vetoed Files user permission is assigned to the user through a permission set. To resolve the issue, remove the user permission, and then import the file again. For more information, see [Understanding "Query Non Vetoed Files" Permission and File Access](https://help.salesforce.com/s/articleView?id=004517924&type=1&language=en_US).

## Customizing Permissions

If you customize this feature, for instance by adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions, and is an alternative to cloning permission sets.

#### See Also

- [Manage and Assign Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)