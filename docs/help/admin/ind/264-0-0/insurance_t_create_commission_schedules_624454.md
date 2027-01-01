---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a69749dfac40378e2f9ff77038e4e97343a063605b0954a59bb8f0924b48f5f
title: Create Commission Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_create_commission_schedules_624454.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_schedules_624454.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3e21d9a3681718cffef2f14722424e636614a81897bf97bd95b06e41f030ab
description: Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.
products:
  - Insurance
release: "264"
---
# Create Commission Schedules

Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.

Before You Begin

- [Add Commission Schedules and Set Up tabs to records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.htm&release=264.0.0&type=5 "Add tabs to record pages so your users can configure commission schedules and view commission assignments.").
- [Create commission calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5 "Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.").

You get to choose which objects can use a commission schedule, for example Quote, InsurancePolicy, Contract, and Producer objects.

1. From the App Launcher, find and select **Commission Schedules**.
2. Click **New**.
3. Enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169731e102">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243128445720"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243128445720"><!-- --></a>Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169731e108">
                  <p style="margin-bottom:0;">Name of the schedule.</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243128474122"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243128474122"><!-- --></a>Description</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">Description.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243129730032"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243129730032"><!-- --></a>Active</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">Select this check box to make the commission schedule available to use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243129954154"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243129954154"><!-- --></a>Effective Start Date</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">The beginning of the date range for this schedule.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243130044560"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243130044560"><!-- --></a>Effective End Date</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">The end of the date range for this schedule.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243126605530"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243126605530"><!-- --></a>Calculation Type</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p>How to calculate the commission. You can use a Decision Matrix, Expression Set, Calculation Matrix, Calculation Procedure, Integration Procedure, a flat Amount, or a Rate.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you're new to Insurance in Summer '23 or later and are using the Business Rule Engine (BRE) license, use Expression Set and Decision Matrix instead of Calculation Procedure and Calculation Matrix. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;">Calculation Process Name</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">The name of the calculation process to reference for the Decision Matrix, Expression Set, Calculation Matrix, Calculation Procedure, and Integration Procedure types.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137353088"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137353088"><!-- --></a>Commission Amount</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">An amount for the Amount type.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;">Commission Rate</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">A percentage for the Rate type.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137510758"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137510758"><!-- --></a>Commission Structure</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">Flat or Tiered for the Decision Matrix and Calculation Matrix types.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;" id="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137752438"><a name="insurance_t_create_commission_schedules_624454__uuid-e069d25e-c609-42df-df52-b7e80e9730e8_para-idm3303243137752438"><!-- --></a>Applicable Object</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p style="margin-bottom:0;">The objects that can be assigned this commission schedule (for example, Quote, InsurancePolicy, Contract, Producer).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;">Calculation Process Input Mapping</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p>A field value to use as input for the commission calculation for the Decision Matrix, Expression Set, Calculation Matrix, Calculation Procedure, and Integration Procedure types.</p>
                  <p style="margin-bottom:0;">To edit input mappings after you save a commission schedule, click <strong class="uicontrol">Add New</strong> to add a new field value, or click the trash icon to delete an existing one.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e102 ">
                  <p style="margin-bottom:0;">Calculation Process Output</p>
                </td>

                <td data-label="Name of the schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d169731e108 ">
                  <p>A field value and formula to apply to the commission calculation output for the Decision Matrix, Expression Set, Calculation Matrix, Calculation Procedure, and Integration Procedure types.</p>
                  <p style="margin-bottom:0;">To edit process output after you save a commission schedule, click <strong class="uicontrol">Add New</strong> to add a new field value and formula, or click the trash icon to delete an existing field and formula.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.

- [Assign Commission Schedules to Products](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_products_624588.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.")
- [Assign Commission Schedules to Producers](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_producers_624715.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.")