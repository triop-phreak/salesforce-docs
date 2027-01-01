---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2633f430bbfd4138343921ef88ba63be12c9f13b51640e19087d0974d265acd
title: Create and Configure Decision or Lookup Tables for Coverage-Based Pricing for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee002395098a812f2e96918c22c579fdc256aeec0eabcf01d27dd648afc57d47
description: Create Decision or lookup tables and select the objects or the custom metadata type that contains the pricing rules.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Configure Decision or Lookup Tables for Coverage-Based Pricing for Work Order Estimation

Create Decision or lookup tables and select the objects or the custom metadata type that contains the pricing rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14464e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e70 ">To set up Salesforce Pricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e70 ">Salesforce Pricing admin AND Salesforce Pricing Manager AND Salesforce Pricing Design
              Time User</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Decision or Lookup Tables for Coverage-based Pricing">
        <caption>Decision or Lookup Tables for Coverage-based Pricing</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14464e111">Table Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14464e114">source object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14464e117">Conditions (Source Object Field)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14464e120">results (Source Object field)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">Asset Warranty Labor Coverage Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Asset Warranty</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 ">Id</td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 ">LaborCovered</td>

          </tr>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">Asset Warranty Part Coverage Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Asset Warranty</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 ">Id</td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 ">PartsCovered</td>

          </tr>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">Warranty Term Labor Coverage Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Warranty Term</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 ">Id</td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 ">LaborCovered</td>

          </tr>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">Warranty Term Parts Coverage Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Warranty Term</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 ">Id</td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 ">PartsCovered</td>

          </tr>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">Service Contract Coverage Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Contract Line Item</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 "><a name="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_iyt_vpv_tcc"><!-- --></a>
              <ul id="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_iyt_vpv_tcc">
                <li>Product2Id</li>

                <li>ServiceContractId</li>

                <li>Status</li>

              </ul>
            </td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 ">Discount</td>

          </tr>
          <tr class="">
            <td data-label="Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e111 ">IFS Pricebook Entries</td>

            <td data-label="source object" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e114 ">Price Book Entry</td>

            <td data-label="Conditions (Source Object Field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e117 "><a name="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_qyn_ypv_tcc"><!-- --></a>
              <ul id="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_qyn_ypv_tcc">
                <li>PriceBook2Id</li>

                <li>Product2Id</li>

              </ul>
            </td>

            <td data-label="results (Source Object field)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14464e120 "><a name="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_bsf_1qv_tcc"><!-- --></a>
              <ul id="aslm_woe_create_configure_decision_or_lookup_tables_for_coverage_based_pricing__ul_bsf_1qv_tcc">
                <li>Id</li>

                <li>UnitPrice</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To illustrate the process, here's how to create the "Asset Warranty Labor Coverage Entries" table.

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Click **New**.
    
    The Basic Details page appears.
3. Enter basic details.
    1. Enter a name, API name, and description.
    2. In Application Usage, select **Pricing**.
    3. Based on the number of records in your decision table, select a decision table type.
        
        If the number of records in the decision table is less than 100,000, select **Low Volume**. If the number of records in the decision table exceeds 100,000, select **Medium Volume**.
    4. Select **Create Decision Table**.
    5. Click **Save & Next**.
        
        The Conditions & Results page appears.
    6. Configure Conditions & Results page:
4. Configure conditions and results.
    1. Configure these settings:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d14464e367">Setting</th>
                  <th class="slds-cell-wrap" scope="col" id="d14464e370">Value</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d14464e367">Source Object </td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d14464e370">
                    <strong class="uicontrol">Asset Warranty</strong>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d14464e367">Conditions section</td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d14464e370">
                    <p>Source Object Field: <strong class="uicontrol">Id</strong></p>
                    <p>Condition Type:
                      <strong class="uicontrol">All conditions are met (AND)</strong>
                    </p>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d14464e367">Results section</td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d14464e370">
                    <p>Source Object Field: <strong class="uicontrol">LaborCovered</strong></p>
                  </td>
                </tr>
              </tbody></table>
    2. Click **Save & Next**.
        
        The Behavious page appears.
5. Configure these behaviours.
    
    Filter Result By: **First Match**
    
    Sort By: **LaborCovered**
    
    Sort Order: **Descending with Blank Values Last**
6. Click **Save & Next**.
    
    The **Preview & Save** page appears.
7. Preview and save your settings.
    
    The decission table is created.
8. Activate the decission table created.
9. From the App Launcher, find and select **Lookup Tables**. Access the lookup table and verify the Input Data to Output Data mapping for the decision table.

Use this process to create the remaining tables.