---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c91125c34710ecb701c49081661dac632b0a54da3bfbcbcdcfb06b3e2d53ceac
title: Define a Decision Matrix to Determine Coverage Information Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_define_decision_matrix_coverage_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_define_decision_matrix_coverage_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0829bb1a41b5c5f7acc6a1a98b6e7e82340a5264b1a85dc40eeab4c94c7929b
description: To determine additional coverage information for a coverage requirement discovery request, such as the required documentation and relevant URLs, create a decision matrix and then configure an expression set with the decision matrix.
products:
  - Health
release: "264"
---
# Define a Decision Matrix to Determine Coverage Information Extensions

To determine additional coverage information for a coverage requirement discovery request, such as the required documentation and relevant URLs, create a decision matrix and then configure an expression set with the decision matrix.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90256e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e66 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e66 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e66 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e66 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix**, and click **Next**.
4. Provide a name for the decision matrix.
5. Select **Standard** as the type.
6. Save your work.
7. On the Related tab on the decision matrix record page, click version 1 of the matrix.
8. Add input and output columns for the decision matrix. Based on your unique business requirements, include all the parameters required to determine coverage extensions. Set the value for each column following FHIR specifications.
    
    For instance, your decision matrix can look something like this:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
              <col style="width:11.11111111111111%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d90256e188">Input data</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d90256e191">output data</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Input data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 "><strong>CPTCode</strong></td>

                <td data-label="output data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 "><strong>PlanType</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 "><strong>Gender</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 "><strong>Age</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 "><strong>ServicingProvider</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><strong>DocsNeeded</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><strong><strong>URLName</strong></strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><strong>URL</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><strong>URLType</strong></td>

              </tr>
              <tr class="">
                <td data-label="Input data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">00123</td>

                <td data-label="output data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">PPO</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">Male</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">20</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">Bloomington Healthcare</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">admin</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">MRI Guidelines</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><a href="https://www.mriguidelines.com" target="_blank">https://www.mriguidelines.com</a></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">absolute</td>

              </tr>
              <tr class="">
                <td data-label="Input data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">00124</td>

                <td data-label="output data" class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">PPO</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">Female</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">20</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e188 ">Bloomington Healthcare</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">clinical</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">MRI Guidelines</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 "><a href="https://www.mriguidelines.com" target="_blank">https://www.mriguidelines.com</a></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90256e191 ">absolute</td>

              </tr>
            </tbody>
          </table>
9. Save and activate the decision matrix.

After you create the decision matrix, reference it from the CDS\_DetermineCoverageExtensions expression set template. The HlsCdsValidateCoverageExtension integration procedure calls the expression set to determine the coverage extensions for a coverage requirement discovery request.

#### See Also

- [_Salesforce Help:_ Create or Modify Decision Matrices by Using CSV Files](https://help.salesforce.com/s/articleView?id=ind.use_csv_files_to_create_modify_decision_matrices.htm&type=5&language=en_US)
- [_Salesforce Help:_ Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)