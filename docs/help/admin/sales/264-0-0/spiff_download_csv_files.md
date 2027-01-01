---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de9028c9b08e6c14323d8cdd538da8571f15dc09148b1688319d61b1b81dacc9
title: Download a Change Set as a CSV File in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_download_csv_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_download_csv_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada97e040831c4b71430375955dd4a9665c8fc11b28a767aa964d783fab508d0
description: The CSV file includes all changes in the change set and the test results.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Download a Change Set as a CSV File in Salesforce Spiff

The CSV file includes all changes in the change set and the test results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56525e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56525e81 ">
              <p style="margin-bottom:0;">To download a change set CSV file in Salesforce Spiff:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56525e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Change Sets: View</li>

                <li>Sandboxes: Manage</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the parent environment, go to Admin and select **Settings**.
    
    You can also download a change set from a sandbox after you’ve submitted the change set to the parent environment. See [Test and Submit Salesforce Spiff Change Sets](https://help.salesforce.com/s/articleView?id=sales.spiff_test_submit_change_sets.htm&release=264.0.0&type=5 "Before submitting a change set to the production environment, validate the change set to check for potential issues that prevent Spiff from merging the changes. However, validating a change set doesn’t verify that the changes result in calculable commission statements. Before submitting your change set, select the necessary dependent items. If you don’t include the dependencies, calculation errors can occur. After you test your changes, submit the change set for approval and deployment.").
2. Under Environments, select **Inbound Change Sets**.
3. In the Name column, click the change set.
4. Next to the Description field, click **Download** (1).
    
    ![Spiff dashboard highlighting the Download CSV button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_download_csv.png)