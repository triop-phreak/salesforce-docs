---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d107583e88b6a6de49c5aa48a59b2bd3ced924b1d82a9528ecc390f20eb54580
title: Claim Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_tactic_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_tactic_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48e5e601fe152d68729f6320c1d2c947517bb474fff82af79bdc77fd59ecf87e
description: "Trade Promotion Management considers three main aspects during claim-tactic calculations: the relevant period, the products that are valid during the relevant period, and manual input validation."
products:
  - Consumer Goods
release: "264"
---
# Claim Calculations

Trade Promotion Management considers three main aspects during claim-tactic calculations: the relevant period, the products that are valid during the relevant period, and manual input validation.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Don’t delete a claim that still has calculated measures. Cancel or adjust it first so off-platform calculation data is cleaned up and Spend Planning and Promotion P&L stay correct. You can delete a claim once you have canceled it.

Claim calculation is triggered when these conditions are met:

- Claims or claim tactics are updated.
- KPI values are manually edited.
- External claims are imported by using Data Loader.

You must configure these settings for claim calculation.

- Enable claim overwrite for the sales organization.
- Configure the product level at which the KPI values of a claim tactic are saved. Configure the product level from the claim template by using the Claim Tactic Product Level setting.

Claims aren't calculated automatically for batch processes. When you run batch processes, make sure that the batch process triggers claim calculations. To avoid errors in calculations when you run batch processes, perform these actions:

- Delete manual inputs on the batch process when a claim tactic is deleted.
- Insert manual inputs into the batch process when a claim tactic is added.
- Update the claim calculation on the batch and set existing manual inputs as obsolete when manual inputs are added or updated on the batch process.

The system considers the period of the relevant promotion to determine valid products during claim-tactics calculation.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105434e123">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105434e126">Configurations</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105434e123 ">Promotion</td>

                <td data-label="Configurations" class="slds-cell-wrap" style="vertical-align:top;" headers="d105434e126 "><a name="tpm_payments_tactic_calculations__ul_x3t_llf_qsb"><!-- --></a>
                  <ul id="tpm_payments_tactic_calculations__ul_x3t_llf_qsb">
                    <li>
                      <p>Name = Promo ABC</p>
                    </li>

                    <li>
                      <p>Date From = Mar 01, 2022</p>
                    </li>

                    <li>
                      <p>Date Thru = May 31, 2022</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d105434e123 ">Claim Tactic</td>

                <td data-label="Configurations" class="slds-cell-wrap" style="vertical-align:top;" headers="d105434e126 "><a name="tpm_payments_tactic_calculations__ul_y3t_llf_qsb"><!-- --></a>
                  <ul id="tpm_payments_tactic_calculations__ul_y3t_llf_qsb">
                    <li>
                      <p>Name = claim Tactic KPI 1 - Price Cut</p>
                    </li>

                    <li>
                      <p>Date From = Apr 01, 2022</p>
                    </li>

                    <li>
                      <p>Date Thru = Apr 30, 2022</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Valid products are determined from Mar 01, 2022 to May 31, 2022.

During claim-tactic calculations, the system considers only the products that are related to the selected tactic.

After the system determines the relevant time frame and valid products, it validates the manual inputs. When the system sends claims for calculation, here’s how the claims are handled.

- A claim-tactic with the Adjusted or Canceled status is considered canceled.
- A claim-tactic with the Reversal adjustment type is considered canceled.
- A claim-tactic with the To be closed status is considered closed.

- **[Claim KPIs in Promotion P&L](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_displaying_payment_kpis_in_promotion_p_l.htm&release=264.0.0&type=5)**  
    Understand how claim values are read from the Claim Tactic Measure Result tables and shown in the Promotion P&L.
- **[Example of Retrieving KPI Values for Tactics](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_22_1_example.htm&release=264.0.0&type=5)**  
    Here’s an example that shows how the system reads and retrieves values for corresponding tactics that are linked to one claim.
- **[Troubleshoot Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_troubleshooting_issues.htm&release=264.0.0&type=5)**  
    Troubleshoot errors and fix issues that prevent your business processes from completing.