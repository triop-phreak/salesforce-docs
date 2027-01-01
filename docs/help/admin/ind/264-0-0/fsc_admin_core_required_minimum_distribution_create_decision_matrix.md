---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcb7838d59f2ee1777132f87a154f0764a38924b08d07de515841d9d6fafe9ca
title: Create a Decision Matrix for the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_create_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa2320a22021125791f1d68bbab352da74905d82d66e7d45e64a98474743e610
description: Create a decision matrix and add the Set Up Required Minimum Distribution service process and document types. The Set Up Required Minimum Distribution service process uses Business Rules Engine to create rules by using decision matrices and expression sets to show a list of the valid document types that a user can select from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for the Set Up Required Minimum Distribution Service Process

Create a decision matrix and add the Set Up Required Minimum Distribution service process and document types. The Set Up Required Minimum Distribution service process uses Business Rules Engine to create rules by using decision matrices and expression sets to show a list of the valid document types that a user can select from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d355639e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d355639e57 ">To create a decision matrix for the Set Up Required Minimum Distribution service
              process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d355639e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

A decision matrix matches the input values to a table row and returns the row's output values. The FSCWlthServiceProcess\_GetDocumentTypes integration procedure in the FSCWlth\_SetupRequiredMinimumDistribution Omniscript reads the table values.

1. Create a decision matrix.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. In the Omnistudio app, from the navigation bar, select **Lookup Tables**.
    3. Click **New**.
    4. Click **Decision Matrix**, and then click **Next**.
    5. Enter GetAllRequiredDocumentTypes as the name of the decision matrix, and select **Standard** as the type. Save your changes.
2. Click the **Related** tab.
3. In Decision Matrix Versions, click the name of the decision matrix.
4. Add a column.
    1. Click **Add Column**.
    2. Enter ProcessName as the column header.
    3. Select **Input** as the header type.
    4. Select **Text** as the data type.
    5. Click **Done**.
5. Add another column.
    1. Click **Add Column**.
    2. Enter DocumentTypes as the column header.
    3. Select **Output** as the header type.
    4. Select **Text** as the data type.
    5. Click **Done**.
6. Click **Add Row**.
7. Add the service process name.
    1. Click the edit icon in the ProcessName box.
    2. Enter the API name of the Set Up Required Minimum Distribution service process, and press Enter.
8. Add the document types.
    1. Click the edit icon in the DocumentTypes box.
    2. In a comma-separated list, enter the document types that you created for the Set Up Required Minimum Distribution service process, and press Enter.
9. Save and activate the decision matrix.