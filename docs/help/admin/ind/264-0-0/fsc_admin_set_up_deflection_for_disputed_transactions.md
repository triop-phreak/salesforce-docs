---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d7dad146fa21359ef9299afd77aaf0842f431e18d17e82318fe126dcac46b69
title: Set Up Deflection for Disputed Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_deflection_for_disputed_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_deflection_for_disputed_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f22bb9e43eccd56938fbd2f7df1e28c6001109d9cf7c5db291c090eae4d81e68
description: Transaction deflection helps you redirect the disputed transactions based on predefined business rules and criteria. The deflection feature in Transaction Dispute Management gives you the flexibility of defining certain thresholds for transactions using an expression set. During a dispute request intake, when transactions don’t satisfy the thresholds, they can be resolved without requiring further investigations.
products:
  - Financial Services
release: "264"
---
# Set Up Deflection for Disputed Transactions

Transaction deflection helps you redirect the disputed transactions based on predefined business rules and criteria. The deflection feature in Transaction Dispute Management gives you the flexibility of defining certain thresholds for transactions using an expression set. During a dispute request intake, when transactions don’t satisfy the thresholds, they can be resolved without requiring further investigations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Build an Expression Set for Transaction Deflection](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_deflection_for_disputed_transactions.htm&release=264.0.0&type=5)**  
    Set up an expression set to determine the deflection status of disputed transactions based on validation outcomes.
- **[Configure Thresholds for Disputed Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_deflection_for_disputed_transactions.htm&release=264.0.0&type=5)**  
    Define a date threshold and a disputed amount threshold for transactions. When a disputed transaction is older than the date threshold, it can be marked invalid, or if the amount disputed in a transaction is less than the disputed amount threshold, it can be cleared for automatic write-off. If a transaction is cleared for automatic write-off, the disputed amount can be credited to the customer without further investigation.

## Build an Expression Set for Transaction Deflection

Set up an expression set to determine the deflection status of disputed transactions based on validation outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d272985e123">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">To save an expression set template as an expression set version:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">Rule Engine Designer</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">To run expression sets:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">Rules Engine Runtime</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">To update
                  Integration
                  Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">OmniStudio Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">To run Integration Procedures:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e123 ">OmniStudio User</td>

              </tr>
            </tbody>
          </table>

1. Clone the expression set template.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Expression Set Templates**.
    3. From the expression set templates list view, click **Determine Deflection Status**.
    4. Click **Save As**.
        
        The template is cloned and saved as an expression set. You can find the expression set in the expression set list.
    5. Open the expression set properties.
    6. In the Rank field, enter a rank number.
        
        When more than one enabled version matches an expression set call, and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have rank values set to 1 and 2, the version with rank 2 is chosen.
    7. Activate the expression set.
        
        After you activate the expression set, reference it in the FSC/DisputeManagementCaseDeflection Integration Procedure.
2. Update the Integration Procedure with the expression set name.
    1. From the App Launcher, find and select **OmniStudio**.
    2. In the OmniStudio app, from the navigation bar, select **Integration Procedures**.
    3. Select the FSC/DisputeManagementCaseDeflection Integration Procedure and open the highest version.
    4. Create a version of the Integration Procedure.
    5. Click **CaseDeflectionExpressionSetAction** expression set action.
    6. In the **Configuration Name** field, enter the name of the expression set.
    7. Save and activate the Integration Procedure.

## Configure Thresholds for Disputed Transactions

Define a date threshold and a disputed amount threshold for transactions. When a disputed transaction is older than the date threshold, it can be marked invalid, or if the amount disputed in a transaction is less than the disputed amount threshold, it can be cleared for automatic write-off. If a transaction is cleared for automatic write-off, the disputed amount can be credited to the customer without further investigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d272985e346">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e346 ">To create, update, and delete expression sets:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e346 ">Rule Engine Designer</td>

              </tr>
            </tbody>
          </table>

1. Open the expression set and view expression set resources.
    1. From the App Launcher, find and select Business Rules Engine.
    2. From the app navigation menu, select Expression Sets.
    3. Select the expression set that you cloned from the expression set template.
    4. On the Details page of your expression set, click the version of the expression set to update.
    5. To see the expression set resources, open the Resource Manager.
2. Configure the date threshold.
    1. Under **Constants**, edit each of these variables to update the date threshold.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e438">VARIABLE</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e441">DESCRIPTION</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e444">CURRENT DEFAULT VALUE</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">CAAgeLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e441 ">Represents the value of the date threshold for transactions made
                          through a checking account. </td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e444 ">60</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">CAAgeLimitText</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">CCAgeLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e441 ">Represents the value of the date threshold for transactions made
                          through a credit card.</td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e444 ">90</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">CCAgeLimitText</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">DefaultAgeLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e441 ">Represents the value of the date threshold for transactions made
                          through any other account except current account and credit card.</td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e444 ">180</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e438 ">DefaultAgeLimitText</td>

                      </tr>
                    </tbody>
                  </table>
    2. Update the current default values to new values that suit your business needs. If a transaction is older than the number of days specified in the default value field, then the transaction is marked invalid and it’s not eligible for dispute.
3. Configure the disputed amount threshold.
    1. Under **Constants**, edit each of these variables to update the disputed amount threshold.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e550">VARIABLE</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e553">DESCRIPTION</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272985e556">CURRENT DEFAULT VALUE</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">CAAmountLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e553 ">Represents the value of the disputed amount threshold for
                          transactions made through a checking account.</td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e556 ">50</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">CAAmountLimitText</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">CCAmountLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e553 ">Represents the value of the disputed amount threshold for
                          transactions made through a credit card.</td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e556 ">100</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">CCAmountLimitText</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">DefaultAmountLimit</td>

                        <td data-label="DESCRIPTION" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e553 ">Represents the value of the disputed amount threshold for
                          transactions made through any other account except current account and credit
                          card.</td>

                        <td data-label="CURRENT DEFAULT VALUE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d272985e556 ">200</td>

                      </tr>
                      <tr class="">
                        <td data-label="VARIABLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d272985e550 ">DefaultAmountLimitText</td>

                      </tr>
                    </tbody>
                  </table>
    2. Update the current default values to new values that suit your business needs. If the amount disputed in a transaction is less than the amount specified in the default value field, then the transaction is cleared for automatic write-off.
4. After you configure the new thresholds, save and activate the expression set.