---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db51b588a8c6c129e538860173d0a34a499df525464c2c1dee716af028338184
title: View Application Test Results Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_test_results_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_test_results_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be7dd85498e45e821b97cd5bb91e4b969add93eafe521d9239deed56f681b32a
description: View all test results for your org in the default view for 30 days unless cleared, not just tests that you have run.
products:
  - Salesforce Platform
release: "264"
---
# View Application Test Results Details

View all test results for your org in the default view for 30 days unless cleared, not just tests that you have run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <span id="code_test_results_details__Apex_Code_editions_text"><a name="code_test_results_details__Apex_Code_editions_text"><!-- --></a><strong>Enterprise</strong>,
                  <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
                  Editions</span></p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Editions for Flow Builder and Licenses
                  for Integrated Features</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:74%">
          <col style="width:26%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31895e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">
              <span id="code_test_results_details__class_perm_text"><a name="code_test_results_details__class_perm_text"><!-- --></a>To define, edit, delete, set security, and set version
                settings for Apex classes:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">
              <span id="code_test_results_details__apex_perm_value"><a name="code_test_results_details__apex_perm_value"><!-- --></a>Author Apex</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">
              <span id="code_test_results_details__class__runtest_perm_text"><a name="code_test_results_details__class__runtest_perm_text"><!-- --></a>To run Apex tests:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">
              <span id="code_test_results_details__apex_runtest_perm_value"><a name="code_test_results_details__apex_runtest_perm_value"><!-- --></a>View Setup and Configuration</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">To open, edit, or create a flow test in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">To view test run details in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31895e85 ">View All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Application in the Quick Find box.
2. Select **Application Test Execution**, then click **View Test History**.
3. Click **View** to view more details about a specific test run.

#### See Also

- [View Application Test Results](https://help.salesforce.com/s/articleView?id=platform.code_test_results.htm&release=264.0.0&type=5 "From Setup, enter Application in the Quick Find box, select Application Test Execution, then click View Test History to view all test results for your org, not just tests that you have run. Test results are retained for 30 days after they finish running, unless cleared.")