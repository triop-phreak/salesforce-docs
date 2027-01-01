---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f4311de5b646d7c5558641baabd37e437b894c70aa126c2b0d01f94873fd7c
title: Create a Decision Matrix for the Wealth Banking Update Profile Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_a_decision_matrix_for_the_update_profile_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_decision_matrix_for_the_update_profile_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9888078fa0a5c97570c53cad6e341ac03c6b3cfbe35ed4e5d8f71706e0e708e
description: Create a decision matrix and add the Update Profile service process and document types. To show a list of valid document types that a user can select, the Update Profile service process uses Business Rules Engine to create rules by using decision matrices and expression sets. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for the Wealth Banking Update Profile Service Process

Create a decision matrix and add the Update Profile service process and document types. To show a list of valid document types that a user can select, the Update Profile service process uses Business Rules Engine to create rules by using decision matrices and expression sets. Document types are a list of supporting documentation that a user can request from a client to validate the new information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d357028e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d357028e57 ">To create a decision matrix for the Update Profile service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d357028e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

A decision matrix matches the input values to a table row and returns the row's output values. The FSCWlthServiceProcess\_GetDocumentTypes integration procedure in the FSCWlth\_UpdateProfile Omniscript reads the table values.

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the Omnistudio app, from the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter GetAllRequiredDocumentTypes as the name. Select **Standard** as the type. Save your changes.
6. Click the Related tab.
7. In Decision Matrix Versions, click the name of the decision matrix.
8. Create the Process Name column.
    1. Click **Add Column**.
    2. Enter ProcessName as the column header.
    3. Select **Input** as the header type.
    4. Select **Text** as the date type.
    5. Click **Done**.
9. Create the Document Types column.
    1. Click **Add Column**.
    2. Enter DocumentTypes as the column header.
    3. Select **Output** as the header type.
    4. Select **Text** as the data type.
    5. Click **Done**.
10. Click **Add Row**.
11. In ProcessName, click the edit icon. Enter the API name of the Update Profile Service Process Definition, and press Enter.
12. In DocumentTypes, click the edit icon. In a comma-separated list, enter the document types that you created earlier for the Update Profile service process, and press Enter.
13. Save your changes.
14. Activate the decision matrix.