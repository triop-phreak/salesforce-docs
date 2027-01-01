---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 561d9599c345830e15b3e456d824bc3553e32308fe4101fbe0c7ea6ba904eab1
title: Configure Workflow to Determine Coverage Information Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_coverage_info_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_coverage_info_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a8c0f68cd5c969b17acc9c233aa2a303aee3764cc28f7c7b29fe09af7f94ca
description: Use a decision matrix and expression set to automate the process of determining coverage information extensions for a coverage requirement discovery request.
products:
  - Health
release: "264"
---
# Configure Workflow to Determine Coverage Information Extensions

Use a decision matrix and expression set to automate the process of determining coverage information extensions for a coverage requirement discovery request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Decision matrices and expression sets are key components in Business Rules Engine. A decision matrix is a lookup table with user-defined input and output columns. The engine receives inputs and then retrieves the corresponding outputs. When an expression set invokes a decision matrix, the engine identifies the table row matching the input values and returns the output associated with that row.

Coverage Requirement Discovery provides the pre-built CDS\_DetermineCoverageExtensions expression set template. This template works with a decision matrix to determine the documentation required for coverage to be provided for a requested service. It also identifies relevant URLs that support the response to the request.

- **[Define a Decision Matrix to Determine Coverage Information Extensions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_define_decision_matrix_coverage_extensions.htm&release=264.0.0&type=5)**  
    To determine additional coverage information for a coverage requirement discovery request, such as the required documentation and relevant URLs, create a decision matrix and then configure an expression set with the decision matrix.
- **[Configure Expression Set to Determine Coverage Information Extensions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_expression_set_crd.htm&release=264.0.0&type=5)**  
    Reference the decision matrix for determining coverage information in the pre-built CDS\_DetermineCoverageExtensions expression set. Create resources for each input and output variable defined in the decision matrix. Then, map the variables to the resources.