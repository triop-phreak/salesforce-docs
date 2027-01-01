---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a69c4bbc8b8751ca4c8dc3ad52d7432b7654871a43602efd4f70b12c65ce9d
title: Schedule Server Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_schedule_server_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_schedule_server_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7604ea47b1af8edefb81e5d10bc0aacbbd597f095b752c9b62aaeef018ffb22
description: To fulfill business processes, run the batch server processes available with the Trade Promotion Management package. These server processes manage recalculations for updates in interfaced data and require that the master data be loaded into the system. When you schedule the TPM Calculation chain, the server process runs Promotion Reorganization—cleaning up deleted or inactive promotions, Promotion Calculation, Account Product List, and Account Plan Add-Ons.
products:
  - Consumer Goods
release: "264"
---
# Schedule Server Processes

To fulfill business processes, run the batch server processes available with the Trade Promotion Management package. These server processes manage recalculations for updates in interfaced data and require that the master data be loaded into the system. When you schedule the TPM Calculation chain, the server process runs Promotion Reorganization—cleaning up deleted or inactive promotions, Promotion Calculation, Account Product List, and Account Plan Add-Ons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Ensure that tenant pairing is successfully completed and that the master data be loaded into the system

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111062e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e66 ">To schedule server processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Run batch server processes available with the Trade Promotion Management package to manage calculations for updates in interfaced data. Unlike the real-time browser updates and the Save & Calculate process that calculates small adjustments, batch server processes handle large volumes of data changes, ensuring systematic updates across the system.

1. From Setup, select **Developer Console**.
2. Click **Debug** | **Open Execute Anonymous Window**.
    
    The Enter Apex Code window opens.
3. To run the batch process, run one of these Apex classes:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111062e139">Batch Process To</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111062e142">Apex Class</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111062e145">Code Snippet</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Batch Process To" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e139 ">Remove all promotion attachments that aren’t linked to any
                  promotion.</td>

                <td data-label="Apex Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e142 ">PromotionAttachmentClearNotUsedBatch</td>

                <td data-label="Code Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e145 ">
                  <code>Database.executeBatch(new
                      PromotionAttachmentClearNotUsedBatch());</code>
                </td>

              </tr>
              <tr class="">
                <td data-label="Batch Process To" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e139 ">Transfer all KPI sets to off-core.</td>

                <td data-label="Apex Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e142 ">KpiSetTransferBatch</td>

                <td data-label="Code Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e145 ">
                  <p>
                    <code>Database.executeBatch(new
                      KpiSetTransferBatch());</code>
                  </p>
                  <p style="margin-bottom:0;">The maximum batch size is 40.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Batch Process To" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e139 ">
                  <p>Trigger the TPM calculation chain. When the TPMCalculationChain class is
                    triggered, processes are run as per the flow that’s set for the calculation
                    chain.</p>
                  <p style="margin-bottom:0;">The default calculation chain flow is only for demonstration. Use it
                    as a model to set up your customized calculation chain. After you configure
                    your calculation chain, you can’t change the order of the processes. The
                    calculation chain calculates promotions for only one level.</p>
                </td>

                <td data-label="Apex Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e142 ">TPMCalculationChain</td>

                <td data-label="Code Snippet" class="slds-cell-wrap" style="vertical-align:top;" headers="d111062e145 ">
                  <p>Use one of these code snippets: </p>
                  <ul>
                    <li>To include all processes: <p><code>new
                            cgcloud.TPMCalculationChain('##SALES_ORG##').startProcess();</code></p>.</li>
                    <li><code>cgcloud.TPM_BC_Settings s = new
                          cgcloud.TPM_BC_Settings('##SALES_ORG##');cgcloud.TPMCalculationChain c =
                          new cgcloud.TPMCalculationChain(s);c.startProcess();</code>: To exclude
                      single processes by changing the configuration of the TPM_BC_Settings
                      object, change the settings, such as time range, and accounts of the
                      TPM_BC_Settings object to adjust the scope of the configuration.</li>
                  </ul>
                  <p style="margin-bottom:0;">Enter a valid sales org, for example, 0001 in: <code>##SALES_ORG##</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Execute**.
5. To view the logs, perform one of these steps:
    
    - To open Log Inspector, select **Open Log**.
    - To open the log manually, double-click the log.
    
    For more information, see [Schedule an Apex Class](https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_server_process.htm&release=264.0.0&type=5 "Run batch processes to perform various actions. Before you run the processes, ensure that you load the master data.").
    
    After the code run, the debug log is listed on the Logs tab.