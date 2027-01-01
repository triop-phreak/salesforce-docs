---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5add69f479bc5faad06121dc250c0524c792c40cda9ce65d755650e024fffb9
title: Create the Integration Procedure That Invokes the Calculation Matrix (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_that_invokes_the_calculation_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_calculation_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60fd77079ae83dc41588f6b03fdf1abd717cd3e2a8ae35cdc25dd5de0e8efa07
description: For the managed package runtime, an Integration Procedure calls the GoodStudentDiscountEligibility calculation matrix and returns its result.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure That Invokes the Calculation Matrix (Managed Package)

For the managed package runtime, an Integration Procedure calls the GoodStudentDiscountEligibility calculation matrix and returns its result.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Vlocity Integration Procedures tab, click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag a Matrix Action component into the Structure panel.
4. From the **Matrix Name** drop-down list, select **GoodStudentDiscountEligibility**.
5. Add the following **Matrix Input Parameters**:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e106">
                  <p style="margin-bottom:0;">Data Source</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e112">
                  <p style="margin-bottom:0;">Filter Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e106 ">
                  <p style="margin-bottom:0;">Age</p>
                </td>

                <td data-label="Filter Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e112 ">
                  <p style="margin-bottom:0;">Age</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e106 ">
                  <p style="margin-bottom:0;">GPA</p>
                </td>

                <td data-label="Filter Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e112 ">
                  <p style="margin-bottom:0;">GPA</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Drag a Response Action component into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e175">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e181">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e175 ">
                  <p style="margin-bottom:0;">Send JSON Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e181 ">
                  <p style="margin-bottom:0;">MatrixAction1:Qualified</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e175 ">
                  <p style="margin-bottom:0;">Send JSON Node</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e181 ">
                  <p style="margin-bottom:0;">Qualified</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Go to the Preview tab.
8. In the Input Parameters panel, add the following Key/Value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e249">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207646e255">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e249 ">
                  <p style="margin-bottom:0;">Age</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e255 ">
                  <p style="margin-bottom:0;">23</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e249 ">
                  <p style="margin-bottom:0;">GPA</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d207646e255 ">
                  <p style="margin-bottom:0;">3.2</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Click **Execute**. The output should look like this:
    
    ```
    {
      "Qualified": "true"
    }
    ```
10. Set the Age and GPA to different values, click **Execute**, and observe the results.