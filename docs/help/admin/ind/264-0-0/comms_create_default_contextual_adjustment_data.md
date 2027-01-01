---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c25519b3b8a568bc52c5927dde6ee9c6581585cc14000c25a8be1d056731e9
title: Create Default Contextual Adjustment Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_default_contextual_adjustment_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_default_contextual_adjustment_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f49957749138eceef53b90b444538872b535fdeed6fe1741cd1c4a65b8ad8ba
description: This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Default Contextual Adjustment Data

This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.

You use virtual context rules to buy contextual discount. For example, a sales representative can apply a manual adjustment. Based on user profiles, you can restrict how much you apply a manual adjustment, for example, 5% for a customer.

To use contextual discounts, complete these steps to run this job without picklist value errors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360736e40">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360736e46">
              <p style="margin-bottom:0;">All releases</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <p style="margin-bottom:0;">
                <span class="apiname">AdjustmentData</span>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">Where to Run This
                Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <p>From the Vlocity CMT Administration page, click
                EPC Jobs, then click the
                Start button beside <strong class="uicontrol">CREATE DEFAULTCONTEXTUAL ADJUSTMENT
                  DATA</strong>.</p>
              <p style="margin-bottom:0;">For complete instructions, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_create_default_contextual_adjustment_data___steps.htm&amp;release=264.0.0&amp;type=5" title="This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.">Create Default Contextual Adjustment Data — Steps</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">Risks of Running
                This Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <p style="margin-bottom:0;">Medium Risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">When Not to Run
                This Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <p style="margin-bottom:0;">While the network is busy, during office hours.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">When to Run This
                Job</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <p>This is a synchronous job and should not run more than
                five minutes, but it is recommended to run this job after office
                hours.</p>
              <p style="margin-bottom:0;">This job is not dependent on any other Admin jobs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e40 ">
              <p style="margin-bottom:0;">More
                Information</p>
            </td>

            <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d360736e46 ">
              <ul>
                <li>
                  <p>Do not modify or delete the <span class="apiname">AdjustmentData</span>
                    object.</p>
                </li>

                <li>
                  <p>Do not modify the attributes or the object types
                    which are linked to the System Attributes attribute category.</p>
                </li>

                <li>
                  <p>The <samp class="msgph">Successfully Completed</samp> message appears after this job
                    runs.</p>
                </li>

                <li>
                  <p>A user can see confirmation that the job has run
                    by checking the <span class="apiname">AdjustmentData</span> object in the EPCConsole Object
                    tab.</p>
                </li>

                <li>
                  <p>See Also: <a href="https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.htm&amp;type=5&amp;language=en_US" target="_blank">Qualification Rules for
                      Pricing Adjustments (Contextual Adjustments)</a></p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>