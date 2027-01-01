---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eec31f9749a60c126162220432e58e9890d4753c44fcd4b9fa2b97be99ddbd0
title: Create a Decision Matrix for the Manage Credit Limit Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_a_decision_matrix_for_the_manage_credit_limit_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_decision_matrix_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 746cd3ffcd7db31627315b1d39472ee6d45fd8b7209b3d7995a604e840d3203e
description: Create a decision matrix and add the Manage Credit Limit service process name and document types. The Manage Credit Limit Service process uses the Business Rules Engine to make rules using decision matrices and expression sets. These rules show a list of valid document types that a user can choose from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for the Manage Credit Limit Service Process

Create a decision matrix and add the Manage Credit Limit service process name and document types. The Manage Credit Limit Service process uses the Business Rules Engine to make rules using decision matrices and expression sets. These rules show a list of valid document types that a user can choose from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161556e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161556e57 ">To create a decision matrix for the Manage Credit Limit service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161556e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

A decision matrix matches the input values to a table row and returns the row's output values. The FSCWlthServiceProcess\_GetDocumentTypes integration procedure in the FSCRt|\_ManageCreditLimit Omniscript reads the table values.

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the Omnistudio app, from the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter the Name GetAllRequiredDocumentTypes. For Type, select **Standard**. Then click **Save**.
6. Click the **Related tab**.
7. In the Decision Matrix Versions, click the name of the decision matrix.
8. Click **Add Column**.
    1. In the Column Header enter ProcessName.
    2. For Header Type, select **Input**.
    3. For Data Type, select **Text**.
    4. Click **Done**.
9. Click **Add Column**.
    1. In the Column Header enter DocumentTypes.
    2. For Header Type, select **Output**.
    3. For Data Type, select **Text**.
    4. Click **Done**.
10. Click **Add Row**.
11. Click the edit icon in the ProcessName box.
    1. Enter the API name of the Manage Credit Limit Service Process Definition. Press Enter to confirm the name.
12. Click the edit icon in the DocumentTypes box.
    1. In a comma-separated list, enter the document types you created earlier for the Manage Credit Limit service process. Press Enter to confirm the list.
13. Save your changes.
14. Activate the decision matrix.