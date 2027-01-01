---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79b5c4c723766d7162a9f47e0948c24b58c037a3bd8ca9f1e6f60be187b4f0f2
title: Determine Transaction Enrichment Providers by Using Business Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_define_a_decision_matrix_and_set_up_an_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_define_a_decision_matrix_and_set_up_an_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76b574a7ed686747c596a8b544e5a3ef4e26255f1c11d689bdff435579da66b0
description: Automate the selection of transaction enrichment providers by using business rules. Configure a decision matrix to define the transactions eligible for enrichment and an expression set to determine the correct provider.
products:
  - Financial Services
release: "264"
---
# Determine Transaction Enrichment Providers by Using Business Rules

Automate the selection of transaction enrichment providers by using business rules. Configure a decision matrix to define the transactions eligible for enrichment and an expression set to determine the correct provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d52521e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">To save an expression set template as an expression set version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">To use decision tables in Business Rules Engine and to run expression
              sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">Rules Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">To update integration procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">To run integration procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e69 ">OmniStudio User</td>

          </tr>
        </tbody>
      </table>

Decision matrices and expression sets are key components in the Business Rules Engine. Decision matrices are lookup tables that contain user-defined input and output columns. The engine takes in inputs and then looks up the appropriate outputs. When an expression set calls a decision matrix, the engine locates the table row that matches the input values and returns the output value for that row.

1. Define a decision matrix to determine which provider enriches transactions based on a given transaction code.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Lookup Tables**.
    3. Click **New**.
    4. Select **Decision Matrix** and click **Next**.
    5. For Name, enter EnrichmentProviderMapping, and for Type, select **Standard**.
    6. Save your changes.
    7. On the record page of your new decision matrix, on the Related tab, click version 1 of the matrix.
    8. Add columns to define your input and output data.
        
        The input data includes financial account type and transaction code. The output data includes the enrichment provider name for each transaction code, card type, and payment network. Here’s a sample decision matrix for mapping a transaction code to an enrichment provider name:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                  <col style="width:20%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d52521e224">INPUT DATA</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d52521e227">OUTPUT DATA</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">
                      <strong class="uicontrol">FinancialAccountType(Text)</strong>
                    </td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">
                      <strong class="uicontrol">TransactionCode (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">
                      <strong class="uicontrol">ProviderNames (Text Range)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">
                      <strong class="uicontrol">CardType(Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">
                      <strong class="uicontrol">PaymentNetwork(Text)</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">Credit Card</td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">1300</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">EnrichmentProvider1, ConsumerClarity</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Credit Card</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Mastercard</td>

                  </tr>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">Credit Card</td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">1400</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">EnrichmentProvider1</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Credit Card</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Mastercard</td>

                  </tr>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">Credit card</td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">1500</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">ConsumerClarity</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Credit Card</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Mastercard</td>

                  </tr>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">Credit Card</td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">100000000000006</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Visa</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Credit Card</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Visa</td>

                  </tr>
                  <tr class="">
                    <td data-label="INPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">Credit Card</td>

                    <td data-label="OUTPUT DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e224 ">100000000000009</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Visa</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Credit Card</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52521e227 ">Visa</td>

                  </tr>
                </tbody>
              </table>
    9. Save and activate your decision matrix.
        
        After you create the decision matrix, reference it from the Identify Enrichment Provider expression set template.
2. Set up an expression set to map the corresponding enrichment provider for each transaction code.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Expression Set Templates**.
    3. From the expression set templates list view, click **Identify Enrichment Provider**.
    4. Click **Save As**.
        
        The template is cloned and saved as an expression set. You can find the expression set in the expression set list.
    5. Open the expression set properties.
    6. In the Rank field, enter a rank number.
        
        When more than one enabled version matches an expression set call, and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have rank values set to 1 and 2, the version with rank 2 is chosen.
    7. Activate the expression set.
        
        After you activate the expression set, reference it in the FSC/TransactionDisputeEnrichment Integration Procedure.
3. Update the Integration Procedure with the expression set name.
    1. From the App Launcher, find and select **OmniStudio**.
    2. In the OmniStudio app, from the navigation bar, select **Integration Procedures**.
    3. Select the FSC/TransactionDisputeEnrichment Integration Procedure and open the highest version.
    4. Create a version of the Integration Procedure.
    5. Click **EnrichmentExpressionSetAction** expression set action.
    6. In the Configuration Name field, enter the name of the expression set.
    7. Save and activate the Integration Procedure.