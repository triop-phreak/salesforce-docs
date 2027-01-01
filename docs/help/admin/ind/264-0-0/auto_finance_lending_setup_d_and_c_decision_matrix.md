---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0955718fe1167bab383d503b6269355fc83e11cd9ef6ef66e2daffb05d117d
title: Map Data Use Purposes to Applicants in Automotive Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_d_and_c_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_d_and_c_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcc59fcbf89d3e80037643b9cfa5c667db2dae4546dabbef4ddd6622751543de
description: Create a decision matrix to map data use purposes to the different types of applicants for a vehicle loan or lease application. The decision matrix determines the types of disclosures that applicants are required to provide consent for during the intake process. For example, map a data use purpose for an authorization form to primary applicants for both loans and leases, and map a separate data use purpose to co-applicants for loans.
products:
  - Automotive
release: "264"
---
# Map Data Use Purposes to Applicants in Automotive Lending

Create a decision matrix to map data use purposes to the different types of applicants for a vehicle loan or lease application. The decision matrix determines the types of disclosures that applicants are required to provide consent for during the intake process. For example, map a data use purpose for an authorization form to primary applicants for both loans and leases, and map a separate data use purpose to co-applicants for loans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36687e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36687e69 ">To create a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36687e69 ">Rule Designer Admin permission set</td>

          </tr>
        </tbody>
      </table>

Enable Business Rules Engine in your org.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
    1. Select **Decision Matrix**, and then click **Next**.
    2. Enter the name LendingDataUsePurposes.
    3. Select **Standard** as the type.
    4. Save your changes.
3. Go to the Related tab.
4. On the Decision Matrix Versions tab, click on the **LendingDataUsePurposes V1** version.
5. Click **Add Column** and provide these values.
    1. For Column Header, enter productId.
    2. For Header Type, select **Input**.
    3. For Data Type, select **Text**.
6. Click **Add Column** and provide these values.
    1. For Column Header, enter applicantType.
    2. For Header Type, select **Input**.
    3. For Data Type, select **Text**.
7. Click **Add Column** and provide these values.
    1. For Column Header, enter level.
    2. For Header Type, select **Input**.
    3. For Data Type, select **Text**.
8. Click **Add Column** and provide these values.
    1. For Column Header, enter dataUsePurposeId.
    2. For Header Type, select **Output**.
    3. For Data Type, select **Text**.
9. Click **Done**.
10. Save your changes.
11. Click **Add Row**.
12. Enter the details.
    
    Here is an example of a sample record.
    
       
    | ProductId | ApplicantType | Level | dataUsePurposeId |
    | --- | --- | --- | --- |
    | ID of the vehicle loan or lease financial product record. See [Create Financial Products for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_products.htm&type=5&language=en_US). | Co-Applicant | ApplicationFormProduct | ID of a data use purpose record. See [Configure Data Use Purposes for Automotive Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_data_use_purposes.htm&type=5&language=en_US). |
    | ID of the vehicle loan or lease financial product record. See [Create Financial Products for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_products.htm&type=5&language=en_US). | Primary Applicant | ApplicationFormProduct | ID of a data use purpose record. See [Configure Data Use Purposes for Automotive Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_data_use_purposes.htm&type=5&language=en_US). |
13. Add more rows for other combinations of products and data use purposes.
14. Save your changes.
15. Activate the version.