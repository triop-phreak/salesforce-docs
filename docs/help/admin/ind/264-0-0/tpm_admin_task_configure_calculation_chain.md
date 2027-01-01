---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 638aa7911d782b63e60b9f182d4fa3ffe0bd13cd3c76b31cc11b75c52fdbcd6a
title: Configure TPM Calculation Chain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_configure_calculation_chain.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_configure_calculation_chain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aca083ac10f25af4905c66f73c51d21d934288ec72c881d579b4f6a7bc6048c8
description: The TPM_BC_Settings object is used to configure the TPM Calculation Chain.
products:
  - Consumer Goods
release: "264"
---
# Configure TPM Calculation Chain

The TPM\_BC\_Settings object is used to configure the TPM Calculation Chain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note To include a promotion in the TPM calculation chain, link its anchor account to an account template with a configured Plan Dependent KPI Set. Otherwise, batch processing excludes the promotion and doesn't create tactic product conditions (TPCs). If calculating a single promotion directly creates TPCs, but the nightly batch doesn't, verify that the promotion's anchor account has an account template with a configured Plan Dependent KPI Set.

1. From Setup, click **Developer Console**.
2. Click **Debug** | **Open Execute Anonymous Window**.
3. Enter the Apex code.
    
    Here’s a sample code.
    
    ```
    TPM_BC_Settings s = new TPM_BC_Settings('0001');
    s.execAccountPlanBasic = false;
    s.execAccountPlanBusinessPlan = false;
    s.execAccountProductList = false;
    s.execFundCalculation = false;
    s.execRBFCalculation = false;
    s.execReorganization = false;
    s.execPromotion = true;
    TPMCalculationChain c = new TPMCalculationChain(s);
    c.startProcess();
    ```
    
    You can configure these properties.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98220e98">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98220e100">Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98220e102">Default Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98220e104">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">txId</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">String</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">Random GUID</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Log transaction ID that the calculation chain is run for</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">batchChain</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">String</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 "><code>‘TPM_Calculation_Chain_&lt;SalesOrgName&gt;_&lt;CurrentTimeStamp&gt;’ (e.g
           ‘TPM_Calculation_Chain_0001_20221212_091223’)</code></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Name of the batch chain that the current calculation is run for.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">salesOrg</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">String</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">Value that’s passed into constructor</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Name of the sales org that the calculation is run for.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">daysBefore</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Integer</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">60</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Start point of the time range for the calculation.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">daysAfter</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Integer</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">300</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">End point of the time range for the calculation.The time range of the calculation:
                  Time interval [Today - daysBefore: Today + daysAfter]. Calculation chain
                  considers Account Plans, Funds, and RBFs that overlap with this time range. You
                  can overwrite Account Plans. Promotions aren’t filtered by this time
                  range.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execReorganization</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">
                  <p>Determines whether the reorganization process is run within the chain.</p>
                  <p style="margin-bottom:0;">The
                    reorganization process checks for deleted and canceled promotions, and removes
                    calculation results for these promotions. The invalid results are removed to ensure that
                    they aren’t added to the Account Plan Results.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execAccountProductList</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">
                  <p>Determines whether the Account Product Lists (APL) are updated for the sales org.
                  </p>
                  <p>When this setting is activated, based on the Account Product List Type
                    defined for the sales org, one of these processes starts:</p>
                  <ul>
                    <li>global: The global APL for an account contains only products that are sold
                      at stores as configured in sales org and account. If a measure exists for a
                      product, the product is added to the APL of this account.</li>
                    <li>timedependent: The time-dependent APL for an account is based on the
                      assortments of an account. If there are unsynced changes to an assortment,
                      the assortments are synced with off core applications and the time-dependent
                      APLs is updated.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">refreshAccountProductList</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">false</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether the global APL is recreated or new products are added to the APL.
                  You can configure this property only if you set execAccountProductList as true and the
                  sales org is configured to use global APLs. If the setting is activated, the global APLs
                  are regenerated and outdated products are deleted. If the setting is deactivated, new
                  products are added to the lists, but outdated products aren’t deleted.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">batchSizePAAPLA</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Integer</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">10</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines the number of assortments processed in one Apex batch instance. You can
                  configure this property only if you set execAccountProductList as true and the sales org
                  is configured to use time-dependent APLs.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execAccountPlanBasic</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether the basic, promotion-independent Account Plan Calculation is run.
                  You can configure this property only if Customer Business Plans are used. The worker
                  calculates the basic KPI subset for all account plans in context and materializes the
                  writeback results.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execAccountPlanBusinessPlan</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether the promotion-dependent Account Plan Calculation is run. If
                  Customer Business Plans are used, the system calculates the business plan KPI subset for
                  all account plans in context and materializes the writeback results. If Customer Business
                  Plans aren’t used, the system calculates the complete account-specific KPI sets for all
                  accounts or categories in context, which overlap with the context’s time range (Account
                  Plan View calculation).</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execPromotion</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether promotion calculations are run. Calculates all active promotions
                  for accounts that aren’t canceled or in preparation. The time range and order within
                  promotions isn’t considered. After the promotions are calculated, the mapped calculation
                  results are synced with backend.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">batchSizePromotion</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Integer</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">200</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines the number of promotions that are processed in one Apex batch instance
                  and scheduled for calculation. You can configure the property only if you set
                  execPromotion to true.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execRBFCalculation</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether Rate-Based Funding (RBF) calculations are executed. Calculates
                  RBFs for all accounts that overlap with the time range. After RBFs are calculated, the
                  mapped calculation results are synced with backend.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execFundCalculations</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">true</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Determines whether fund calculations are executed. Calculates funds for all accounts
                  that overlap with the time range. After funds are calculated, the mapped calculation
                  results are synced with backend.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">execClaimCalculation</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Boolean</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">false</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Can’t be overwritten. The Claim Calculation isn’t incorporated into the TPM
                  Calculation Chain. Claims are always calculated live.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e98 ">accountIds</td>
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e100 ">Set&lt;Id&gt;</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e102 ">All accounts with Account Plan Type Plan and a defined KPI set</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98220e104 ">Account details. The system uses these accounts to determine the calculated objects
                  (promotions, account plans, RBFs, and funds).</td>
              </tr>
            </tbody>
          </table>