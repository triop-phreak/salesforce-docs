---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64fd6ec469049a8cb2265a08952ef607902bc977126bbf624699fb8637bd1d0b
title: Product Catalog Naming Conventions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_epc_name_conventions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_epc_name_conventions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d21872475cae4fd34ceb150eab7eb0e0627b5a9d8e4ace5af4b8e48c7694cb73
description: When you create catalog entities, using naming conventions for each type of entity makes the codes consistent. Sales agents and product modelers alike can more easily and quickly identity that they use the right type of entity.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Catalog Naming Conventions

When you create catalog entities, using naming conventions for each type of entity makes the codes consistent. Sales agents and product modelers alike can more easily and quickly identity that they use the right type of entity.

## Examples of Code Naming Conventions

You can define name conventions, such as a suffix or prefix, for your organization to identify entities in the product catalog. Salesforce provides some examples of code prefixes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160861e50">EPC Entity</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160861e52">Code Prefix</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160861e54">Example Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160861e56">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Attribute</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ATT_(TYPE)_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">You can add code for the type of attribute, such as RT for Run-Time, DT for Design-Time, or DC for Decomposition (used in Industries Order Management).</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">ATT_RT_PAY_TYPE</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Payment type (full or monthly plans) (run-time)</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">ATT_DT_CON</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Connection type (design-time)</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Attribute Category</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ACAT_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">
                  ACAT_PHONES

                </td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">ACAT_GAS</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Context Action</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">CA_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">&nbsp;</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Context Dimension</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">DIM_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">DIM_ACCOUNTTYPE</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Account type</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">DIM_SLA</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Service Level Agreement</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">DIM_PRIORITY</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Priority</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Context Scope</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">SCOPE_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">SCOPE_ORDER</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Root scope for Order sObject</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">SCOPE_ASSET</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Root scope for Asset sObject</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Discount</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ACCT_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">ACCT_10M_Discount</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Account discount</p>
                  <p style="margin-bottom:0;">10% off monthly charges for the account for a year</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OD</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">OD_10_OT</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Order discount</p>
                  <p style="margin-bottom:0;">10% off one-time charges for whole order or quote.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">CD_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">CD_15_MONTHLY_1YR</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Contract discount</p>
                  <p style="margin-bottom:0;">Discount all monthly charges by 15% for one year.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Function</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">FN_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">FN_2PHONES_FAM</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Customer with more than two phones who might qualify for family plan.</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Picklist</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">PKL_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">
                  <p>PKL_BAND_COLOR</p>
                  <p style="margin-bottom:0;">PKL_METERTYPE</p>
                </td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Band color for smartwatch</p>
                  <p style="margin-bottom:0;">Meter type</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Picklist Item</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">PLI_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">
                  <p>PLI_CLR_GREY</p>
                  <p style="margin-bottom:0;">PLI_MTR_SMART</p>
                </td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Grey color</p>
                  <p style="margin-bottom:0;">Smart meter</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Price List</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">PL_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">PL_B2B</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Price list for B2B</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Pricing Element</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_(PRICE)</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time price</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">RM_(PRICE)</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_FREE</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time free</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">RM_FREE</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly free</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">LP_(PRICE)_OT</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time loyalty points</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">LP_(PRICE)_RM</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly loyalty points</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ADJ_(PERCENTAGE)_OFF</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time adjustment percentage</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">M_ADJ_(PERCENTAGE)_OFF</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly adjustment percentage</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ADJ_(AMOUNT)_OFF</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time adjustment amount</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">M_ADJ_(AMOUNT)_OFF</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly adjustment amount</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Pricing Variable</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">EFF_OT_LTY_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Effective one-time loyalty total</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">EFF_OT_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Effective one-time standard price total</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">EFFECTIVE_QUANTITY</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Effective quantity</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">EFF_REC_MNTH_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Effective Recurring monthly standard price total </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">LINE_QUANTITY</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Line quantity</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_FEE</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time fee</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">



                  OT_LTY</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time loyalty</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_LTY_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time loyalty total</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time standard price</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC_ADJ_ABS</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time standard price adjustment absolute</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC_ADJ_PCT</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time standard price adjustment percentage</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC_CALC</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time standard price calculated</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC_DISC_PCT_MAN</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">OT_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">One-time </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC </td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC_ADJ_ABS</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price adjustment absolute </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC_ADJ_PCT</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price adjustment percentage </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC_CALC</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price calculated </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC_DISC_PCT_MAN</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price discount percentage manual </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">REC_MNTH_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Recurring monthly standard price total </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ROLLUP_OT_LTY_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Rollup one-time loyalty total</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ROLLUP_OT_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Rollup one-time standard price total</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">ROLLUP_REC_MNTH_STD_PRC_TOTAL</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Rollup recurring monthly standard price total </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">USAGE</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Usage</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Product</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">C_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">C_FIXED_ENERGY</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p>Commercial product</p>
                  <p style="margin-bottom:0;">Basic consumer fixed energy product. </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">T_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p style="margin-bottom:0;">Technical product (resource, service) </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Promotion</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">PROMO_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">
                  <p>PROMO_STUDENTINTERNET</p>
                  <p style="margin-bottom:0;">PROMO_PHONE10_01</p>
                </td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p style="margin-bottom:0;">20% off phone 10 plus $20 data plan for 6 months with 2-year subscription.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Rule</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">RULE_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p style="margin-bottom:0;">Codes for rules shouldn't have spaces.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">RULE_NEW_ACCTS</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Selects new customer accounts.</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">RULE_EXCLUSIVE_REGION</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Selects accounts in exclusive regions.</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Rule Condition</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">RC_</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">RC_NEW_ACCTS</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">AccountStatus equals New</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">RC_WEST_REGION</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Region equals West</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Time Plan</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">TP_(X)M</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">TP_36M</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Time plan where X is the number and M is the unit of time (months in this case). </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">Time Policy</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 "> TPOL_(DATE|DURATION)</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">&nbsp;</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Time policy with duration or date information. </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">
                  <p style="margin-bottom:0;">TPOL_ACTSTART_ENDPLAN</p>
                </td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">
                  <p style="margin-bottom:0;">Time policy with the start and end dates. ACTSTART is Activation Start, and ENDPLAN is End of Plan Duration</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">TPOL_CYCLESTART</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">CYCLESTART is Cycle Start Date, and it is supposed to have as Cycle End Date as End Time Policy.</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">TPOL_FIRSTDAY</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">FIRSTDAY is First Day of Month</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">TPOL_PURCHASEDATE</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">Where PURCHASEDATE is the start Time Policy</td>
              </tr>
              <tr class="">
                <td data-label="EPC Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e50 ">&nbsp;</td>
                <td data-label="Code Prefix" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e52 ">&nbsp;</td>
                <td data-label="Example Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e54 ">TPOL_PURCHASEDATE_ENDPLAN</td>
                <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d160861e56 ">PURCHASEDATE is the start Time Policy and ENDPLAN is the End Plan Duration</td>
              </tr>
            </tbody>
          </table>