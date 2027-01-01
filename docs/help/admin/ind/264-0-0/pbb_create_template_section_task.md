---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff48fc51451ddbea7e9f4e67c4c54b7e3fd770610d750ec8a1e47804cb509dce
title: Create a Template Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_template_section_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_template_section_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c5884c52fdf97927bdef90427d43c7c3e16b9796c0d9160b5680d6d3113393
description: Template sections define the structure of a program template. The associated forecast set contains configuration details for the manufacturing program, the program variants, and related components.
products:
  - Manufacturing
release: "264"
---
# Create a Template Section

Template sections define the structure of a program template. The associated forecast set contains configuration details for the manufacturing program, the program variants, and related components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116042e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e69 ">To modify forecast settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create sections for the program forecasts, program variant forecasts, and program component forecasts. You can only create a template section for a template in Draft or Inactive status.

1. From Setup, in the Quick Find box, enter Program Based Business, and then select **Program Based Business**.
2. Select a template, then click **New Section**.
3. Enter the required values for these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116042e134">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116042e137">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">Unique name for the program template item.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Transformation Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">Type of transformation. Select ForecastSetRelation.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Display Order</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">Display order of the transformation in the manufacturing program template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Transformation Basis</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">Forecast set that’s used for the transformation.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Context Definition Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">
                  <p>Unique name for the context definition that controls the data
                    transformation.</p>
                  <p style="margin-bottom:0;">You can convert forecast fact to opportunity either
                    using the AI Agent or an invocable action. To convert forecast fact to
                    opportunity, specify the context definition name (e.g.,
                    ProgramForecastFactOpportunityConversion__stdctx) and ensure that both source
                    and target context mappings are added to the same template used in the
                    manufacturing program. These mappings guide how data flows from the source to
                    the target.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Source Context Mapping Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">
                  <p>Mapping configuration that defines how fields from the source object are
                    passed into the transformation. </p>
                  <p style="margin-bottom:0;">Options are displayed based on the
                    selected context definition name. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Target Context Mapping Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">
                  <p>Mapping configuration that defines how the transformed data is mapped to
                    fields in the target object. </p>
                  <p style="margin-bottom:0;">Options are displayed based on the
                    selected context definition name. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e134 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116042e137 ">Description for the template item.</td>

              </tr>
            </tbody>
          </table>
4. Save your work.