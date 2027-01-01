---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a083bb4c59ee75c8afae64278f65cf81bb52166b66a8a6c2e313e32b92458387
title: Use a Formula Operator to Set Data with Formulas and Functions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_formula_operator_set_data_with_formulas_and_functions_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_formula_operator_set_data_with_formulas_and_functions_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870f19153499882bb97c71bef4db53a4cd95d8b08966d23918e1e51b10acf3d5
description: For the managed package runtime, use a formula operator to generate dynamic values by evaluating data with Formulas and using functions to return specific values.
products:
  - Omnistudio
release: "264"
---
# Use a Formula Operator to Set Data with Formulas and Functions (Managed Package)

For the managed package runtime, use a formula operator to generate dynamic values by evaluating data with Formulas and using functions to return specific values.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Add a Set Values action to the Omniscript.
2. In the Set Values Properties, click **Add New Element Value**.
3. In the **Element Value Map**, in the **Element Name** field, enter the new JSON node name.
4. To put a formula in the **Value** field, check **Use Expression For Value** to open the formula editor.
5. Add static values, or dynamic values using merge fields, and add an operator.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    There must be a space on either side of an operator for the operation to run correctly.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24512e100">
                  <p style="margin-bottom:0;">Element Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24512e106">
                  <p style="margin-bottom:0;">Example Value Formula Syntax</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e100 ">
                  <p style="margin-bottom:0;">MergeValues</p>
                </td>

                <td data-label="Example Value Formula Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e106 ">
                  <p style="margin-bottom:0;">= %GrossIncome% - %NetIncome%</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e100 ">
                  <p style="margin-bottom:0;">MergeAndLiteralValues</p>
                </td>

                <td data-label="Example Value Formula Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e106 ">
                  <p style="margin-bottom:0;">= %GrossIncome% - 5000</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e100 ">
                  <p style="margin-bottom:0;">LiteralValues</p>
                </td>

                <td data-label="Example Value Formula Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d24512e106 ">
                  <p style="margin-bottom:0;">= 2 - 2</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Preview the Omniscript to ensure the operation performs correctly.