---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2710905b0561583fa35e10d44e567b333e9af175cd1fc4d0f2b9a8364f6c5d2b
title: Assign Commission Schedules to Producers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_assign_commission_schedules_to_producers_624715.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_producers_624715.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 604cce6e4ec72ed59496b6f03b34743d21f2022c07e00187a9978c126c720db9
description: Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.
products:
  - Insurance
release: "264"
---
# Assign Commission Schedules to Producers

Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.

Before You Begin

- [Add Commission Schedules and Set Up tabs to records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_commission_schedules_and_set_up_tabs_to_records__624154.htm&release=264.0.0&type=5 "Add tabs to record pages so your users can configure commission schedules and view commission assignments.").
- [Create commission calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5 "Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.").
- [Create commission schedules](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_schedules_624454.htm&release=264.0.0&type=5 "Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.").

You can assign commission schedules to producers (as described here) and to insurance products (as described in [Assign Commission Schedules to Products](https://help.salesforce.com/s/articleView?id=ind.insurance_assign_commission_schedules_to_products_624588.htm&release=264.0.0&type=5 "Commission schedule assignments give you control over who gets commissions, how much, and for what. By viewing commission schedule assignments, producers gain insight into how much they're earning as they issue quotes and close deals.")). If you assign the same commission schedule to both a producer and a product, any tweaks you make to the producer's commission schedule assignment take precedence.

You can create as few or as many assignments as you want, though you typically need only three or four per producer. If you add multiple assignments, only one can be associated with the same commissionable event, in the same time period. The assignments reflect terms defined in the commission schedule, and also specify unique information for the producer: minimum and maximum payments, and which events trigger the calculation of a commission. For example:

- Quotes
- Sales
- Endorsements
- Renewals
- Payments
- Cancellations, which result in returned commissions ("chargebacks")
- Reinstatements

Set up events and transaction types that qualify as commissionable events as picklist values in the Commission Schedule Assignment object. From Setup, in Object Manager, go to the Commission Schedule Assignment object. Then add Quote and your custom transaction types (for example, Sold Policy, Changed/Endorsed, and Cancel Policy) to the Commissionable Event Type field's picklist values.

You can tweak assignments over time, for example, raising the maximum commission amount to motivate producers and promote certain products.

If you don't assign commission schedules to any producers, they earn commissions based on product commission assignments, if any exist.

1. From the App Launcher, find and select **Producers**.
2. On the Producers list view, click a **Producer Identifier**.
3. Click the **Commission Schedules** tab, then click Add.
4. To add a commission schedule:
    
    (1) Start entering the name of the commission schedule to add.
    
    (2) Select the check box next to it.
    
    (3) Click Select.
    
    ![Selected value in the Add Commission Schedules window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/comms_producer_commsched_addselect.png)
5. Edit these values to customize the commission schedule for this producer.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101958e214">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3306487989008022"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3306487989008022"><!-- --></a>Effective Start Date</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101958e220">
                  <p style="margin-bottom:0;">The beginning of the date range for this commission schedule
                    assignment. Use a date on or after the Effective Start Date defined in the
                    underlying commission schedule.</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3308109986260027"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3308109986260027"><!-- --></a>Effective End Date</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">The end of the date range for this commission schedule assignment.
                    Use a date on or before the Effective End Date defined in the underlying
                    commission schedule.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm33012975978016042"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm33012975978016042"><!-- --></a>Min Commission Amount</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">Minimum commission amount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995630176"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995630176"><!-- --></a>Max Commission Amount</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">Maximum commission amount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995919038"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995919038"><!-- --></a>Product ID</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">Product ID.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995927212"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995927212"><!-- --></a>Producer ID</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">The ID of the processing producer.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995943418"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995943418"><!-- --></a>Production Code</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">The production code.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Effective Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e214 ">
                  <p style="margin-bottom:0;" id="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995954778"><a name="insurance_assign_commission_schedules_to_producers_624715__uuid-0db1cc7e-0948-ad99-6648-ca38d040fffc_para-idm3303243995954778"><!-- --></a>Commissionable Event Type</p>
                </td>

                <td data-label="The beginning of the date range for this commission schedule assignment. Use a date on or after the Effective Start Date defined in the underlying commission schedule." class="slds-cell-wrap" style="vertical-align:top;" headers="d101958e220 ">
                  <p style="margin-bottom:0;">The events that trigger the calculation of a commission for this
                    assignment (for example, Quote, Sold Policy,
                    Changed/Endorsed).</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click Save.