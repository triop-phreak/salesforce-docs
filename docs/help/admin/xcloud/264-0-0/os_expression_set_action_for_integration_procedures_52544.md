---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206980be3c2010e665bb78ecd1fd12892cdc6aa56d60172967c37990623c84bb
title: Expression Set Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_expression_set_action_for_integration_procedures_52544.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_expression_set_action_for_integration_procedures_52544.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 697a9d4d9e878f5e50f9d50deb08a6c8ff384862fc34a6abacd9a0476b7ad9d6
description: An Expression Set Action invokes the specified Expression Set and returns the results to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Expression Set Action for Integration Procedures

An Expression Set Action invokes the specified Expression Set and returns the results to the Integration Procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note You can ignore a `Calculation Procedure: Not Found` error when exporting an Integration Procedure that calls an Expression Set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8425e40">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8425e46">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d8425e40 ">
            <p style="margin-bottom:0;">Configuration Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8425e46 ">
            <p style="margin-bottom:0;">Set to the Expression Set name.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d8425e40 ">
            <p style="margin-bottom:0;">Remote Options </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8425e46 ">
            <p>Additional invocation options. The following options are predefined, but you
              can also pass options specific to the Expression Set.</p>
            <ul>
              <li><code>includeInputs</code> — Set to
                <code>true</code> to include the Expression
                Set input in the Expression Set output, which is useful for building
                pricing data.
              </li>

              <li><code>reserialize</code> — Set to <code>true</code> if an Expression Set doesn't return
                what you expect. </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&language=en_US)