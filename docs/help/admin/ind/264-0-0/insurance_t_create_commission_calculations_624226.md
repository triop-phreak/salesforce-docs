---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361348f3217de543e4d3f782b1d1e5dc8a4a89cf85a32540923ce090dcbe93b2
title: Create Commission Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_create_commission_calculations_624226.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_calculations_624226.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d653f53af42bf426a86ef91876309c63784cb041c3245700cd4fa301105d5feb
description: Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.
products:
  - Insurance
release: "264"
---
# Create Commission Calculations

Automate complex commission calculations with Decision Matrices, Expression Sets, and Integration Procedures. Your commission schedules either reference these calculations or specify flat amounts or fixed rates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can also use Calculation Matrices and Calculation Procedures to automate commission calculations.

Choose the right tools for the job depending on the complexity of the calculation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99418e52">

            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99418e55">
              <p style="margin-bottom:0;">Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99418e61">
              <p style="margin-bottom:0;">Result</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e52 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_decision_matrices_for_commissions_624271.htm&amp;release=264.0.0&amp;type=5" title="Decision Matrices give you a way to implement complex rules in a systematic, readable way. To calculate commissions based on something more complex than a fixed percentage rate, you start by setting up Decision Matrices.">Flat and tiered matrices</a>

              </p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e55 ">
              <p style="margin-bottom:0;">Take a unique input or set of inputs</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e61 ">
              <p style="margin-bottom:0;">Return a unique output or set of outputs</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e52 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_expression_sets_for_commissions_624353.htm&amp;release=264.0.0&amp;type=5" title="Expression Sets give you the flexibility to perform multiple steps to arrive at a commission amount. You can incorporate a Decision Matrix lookup into an Expression Set.">Expression Sets</a>

              </p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e55 ">
              <p>Look up values in matrices</p>
              <p>Invoke multi-step calculations with conditional evaluations</p>
              <p style="margin-bottom:0;">Perform mathematical operations</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e61 ">
              <p style="margin-bottom:0;">Return calculated commission values</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e52 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedures_for_commissions_624371.htm&amp;release=264.0.0&amp;type=5" title="If a commission calculation requires data from multiple sources, use Integration Procedures to pull all the necessary data together. You can incorporate matrix lookups into an Integration Procedure, have the Integration Procedure use an Omnistudio Data Mapper to fetch data from another source, and then factor that data into the calculation.">Integration Procedures</a>

              </p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e55 ">
              <p>Look up values in matrices and external data sources</p>
              <p>Invoke external integrations</p>
              <p>Invoke multiple expression sets</p>
              <p style="margin-bottom:0;">Manage multiple layers of data transformations</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d99418e61 ">
              <p style="margin-bottom:0;" id="insurance_t_create_commission_calculations_624226__uuid-dd46158f-68f3-ce93-d0b4-718468b7984c_para-idm3303304752104054"><a name="insurance_t_create_commission_calculations_624226__uuid-dd46158f-68f3-ce93-d0b4-718468b7984c_para-idm3303304752104054"><!-- --></a>Return calculated commission values</p>
            </td>

          </tr>
        </tbody>
      </table>

## What's Next

- [Create Commission Schedules](https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_commission_schedules_624454.htm&release=264.0.0&type=5 "Commission schedules define commission calculations and effective dates. You can create a bunch of commission schedules and have different ones in effect for different producers and insurance products, at different times.")

- **[Decision Matrices for Commissions](https://help.salesforce.com/s/articleView?id=ind.insurance_t_decision_matrices_for_commissions_624271.htm&release=264.0.0&type=5)**  
    Decision Matrices give you a way to implement complex rules in a systematic, readable way. To calculate commissions based on something more complex than a fixed percentage rate, you start by setting up Decision Matrices.
- **[Expression Sets for Commissions](https://help.salesforce.com/s/articleView?id=ind.insurance_expression_sets_for_commissions_624353.htm&release=264.0.0&type=5)**  
    Expression Sets give you the flexibility to perform multiple steps to arrive at a commission amount. You can incorporate a Decision Matrix lookup into an Expression Set.
- **[Integration Procedures for Commissions](https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedures_for_commissions_624371.htm&release=264.0.0&type=5)**  
    If a commission calculation requires data from multiple sources, use Integration Procedures to pull all the necessary data together. You can incorporate matrix lookups into an Integration Procedure, have the Integration Procedure use an Omnistudio Data Mapper to fetch data from another source, and then factor that data into the calculation.