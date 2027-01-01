---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0891b91a8f8d6bd0a4824de3ad7313acc435a8cd390a9753d31873fcdfcdb51
title: Create a Decision Matrix for Service Process Document Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_ucm_dec_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_ucm_dec_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03965a90a3d2e9fcb2e6b324a96bd638ecdfa6d4dceb733adc08ac5a3191beab
description: Configure a decision matrix to define which supporting documents you need for specific service processes. This matrix maps a specific process name input value to a list of valid document types shown in the intake form.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for Service Process Document Types

Configure a decision matrix to define which supporting documents you need for specific service processes. This matrix maps a specific process name input value to a list of valid document types shown in the intake form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d308198e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d308198e75 ">To create a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d308198e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Certain service processes require customers to upload specific supporting documents. Instead of adding these requirements directly into the Omniscript, create a decision matrix named GetAllRequiredDocumentTypes. When the process runs, it queries this matrix by using the process name to retrieve the comma-separated list of document types.

The intake Omniscript uses a specific Integration Procedure element to retrieve these requirements. The Extra Payload section of this element passes a ProcessName key value directly as the input to your decision matrix. To load the correct document checklist, make sure that the input row in your matrix exactly matches the value passed from the Omniscript..

Perform this task only if you setting up these service processes that require document validation:

- Update Profile
- Manage Credit Limit
- Set Up Required Minimum Distribution
- Address Update

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the Omnistudio app, from the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter the Name GetAllRequiredDocumentTypes. For Type, select **Standard**. Then click **Save**.
6. On the Related tab on the decision matrix record page, click version 1 of the matrix.
7. In the Decision Matrix Versions, click the name of the decision matrix.
8. Create the Process Name column.
    1. Click **Add Column**.
    2. In the Column Header, enter ProcessName.
    3. For Header Type, select **Input**.
    4. For Data Type, select **Text**.
    5. Click **Done**.
9. Create the Document Types column.
    1. Click **Add Column**.
    2. In the Column Header, enter DocumentTypes.
    3. For Header Type, select **Output**.
    4. For Data Type, select **Text**.
    5. Click **Done**.
10. Click **Add Row**.
11. In ProcessName, click the edit icon. Enter the exact ProcessName value for your service process, and press **Enter**. For the exact values, see [Process Name Values for Service Process Document Types](https://help.salesforce.com/s/articleView?id=ind.fsc_sp_ucm_process_name_values_for_document_types.htm&release=264.0.0&type=5 "Review the process name values required to configure your decision matrix for retrieving service process document types.").
12. In DocumentTypes, click the edit icon.
13. In a comma-separated list, enter the document types that you created for the service, and press **Enter**. For a list of valid document types, see [Service Process Document Types](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_document_types.htm&release=264.0.0&type=5 "Understand the specific document types required for enabling file uploads in service processes. Know the exact label and name values necessary to configure these document types, making sure that intake forms can correctly accept user-submitted documents.").
14. Save your changes.
15. Activate your decision matrix version.

#### See Also

- [_Salesforce Help:_ Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&language=en_US)