---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80a2de131578296b067eb7f34b8141d787d150b196222ae8e7945cbfd3596309
title: Create a Calculation Procedure for a Pricing Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_calculation_procedure_for_a_pricing_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_procedure_for_a_pricing_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44ab617926ed96b3e44077fa30a44ae432b87f4dc5d389ae25b5bd4771785b96
description: To create a pricing matrix, you must create a declarative calculation procedure.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Calculation Procedure for a Pricing Matrix

To create a pricing matrix, you must create a declarative calculation procedure.

For more information about declarative calculation procedures, see [Declarative Calculation Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_declarative_calculation_procedures.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Out of the box, this matrix is designed for use with ​Salesforce Industries Communications, Media, and Energy. If you are using Energy & Utilities Cloud, your variables will be different.

1. On the **Vlocity Calculation Procedures** tab, click **New**.
2. From the **Record Type of new record** picklist, select **Declarative**.
3. Click **Continue**.
4. In the **Calculation Procedure Name** box, enter a name for the calculation procedure.
5. Click **Save**.
6. On the Vlocity Calculation Procedure page, in the **Vlocity Calculation Procedure Versions** related list, click the calculation procedure name.
7. In the **Output Data Mapper Bundle** box, enter the name of the Omnistudio Data Mapper of type Load (JSON) that you created. For more information, see [Create a Pricing Matrix Data Mapper of Type Load(JSON)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_of_type_load_json_.htm&release=264.0.0&type=5 "The second step in creating a pricing matrix is creating a Data Mapper of type Load(JSON). The Data Mapper uses generated values from the calculation procedure and puts it into the order item or other object. The example in this topic uses the OneTimeTotal field with the nonrecurring charge value on the line item object.").
8. Enter the necessary variables. In this example, the variables are:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391012e135">
                  <p style="margin-bottom:0;">Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391012e141">
                  <p style="margin-bottom:0;">Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391012e147">
                  <p style="margin-bottom:0;">Variable ID</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">OriginalPrice</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">OriginalPrice</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">UnitPrice</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">UnitPrice</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">Quantity</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Number</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">Quantity</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">Brand</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Text</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">Brand</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">Speed</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Text</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">Speed</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e135 ">
                  <p style="margin-bottom:0;">Price</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e141 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Variable ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d391012e147 ">
                  <p style="margin-bottom:0;">MemoryCardMatrix__Price</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Pricing Calculations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_pricingmatrix_calcprocedure.png)
9. In the **Preprocessor Class Name** section, in the **Enter your pre-processor Apex class name below** box, enter **CalcProcPreProcessor**.
10. In the **Calculation Steps** section, click **Add Step**.
11. Select **Matrix Lookup**.
12. Enter the name of the calculation matrix you created. For more information, see [Creating a Calculation Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_matrix_to_look_across_multiple_inputs.htm&release=264.0.0&type=5 "Use a calculation matrix to perform a lookup across multiple inputs and return the corresponding output. In calculation matrices, headers are inputs or outputs—at least one output must be defined. Input column data types must exactly match the incoming data types or the lookup won’t work. Input rows must be unique and resolve to a single output.").
13. Select **Include in Calculation Output**.
14. Click **Add Step**.
15. Select **Calculation**.
16. Enter the appropriate input calculation data, for example **Quantity \* (Price (MemoryCard) + OriginalPrice)**.
17. Enter the appropriate output data, for example **UnitPrice**.
18. Select **Include in Calculation Output**.
19. In the **Postprocessor Class** section, in the **Enter your post-processor Apex class name below** box, enter the name of the class you created.
20. On the Vlocity Calculation Procedure Version record detail page, select **Enabled**.