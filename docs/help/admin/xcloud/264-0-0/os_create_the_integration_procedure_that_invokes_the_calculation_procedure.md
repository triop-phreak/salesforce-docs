---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b382ed743a9fbdcdc98d84ca50363b0c037b0407acb239c9c4954fa01e876d56
title: Create the Integration Procedure That Invokes the Calculation Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_that_invokes_the_calculation_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_calculation_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bb3651cd59616b056bbba63385a5e783fb6c317306f80c9c1ae8e6ca5766fd1
description: For the managed package runtime, the example Integration Procedure calls the GoodStudentDiscountCalculation calculation procedure and returns its result.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure That Invokes the Calculation Procedure (Managed Package)

For the managed package runtime, the example Integration Procedure calls the GoodStudentDiscountCalculation calculation procedure and returns its result.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Vlocity Integration Procedures tab, click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag a Calculation Action component into the Structure panel.
4. In the **Calculation Name** property, type GoodStudentDiscountCalculation.
    
    Do not edit any other Calculation Action properties.
5. Drag a Response Action component into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244588e109">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244588e115">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d244588e109 ">
                  <p style="margin-bottom:0;">Send JSON Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d244588e115 ">
                  <p style="margin-bottom:0;">CalculationAction1:output:calculationResults:QuoteAmountAdjusted</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d244588e109 ">
                  <p style="margin-bottom:0;">Send JSON Node</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d244588e115 ">
                  <p style="margin-bottom:0;">QuoteAmount</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Go to the Preview tab and click **Edit as JSON**.
7. In the Input Parameters panel, provide the following input:
    
    ```
    {
      "Input": {
        "GPA": "3.5",
        "Birthdate": "01/01/2000",
        "QuoteAmount": "1000"
      }
    }
    ```
8. Click **Execute**. The output should look like this:
    
    ```
    {
      "QuoteAmount": 850
    }
    ```
9. Set the Age and GPA to different values, click **Execute**, and observe the results.