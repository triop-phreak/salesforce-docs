---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b3fc95e3efb0566b1bb428302a33f7edf3b793f63717b1835028d4b03dffb9a
title: Configure the Claim Financial Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_claim_financial_summary_620121.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_claim_financial_summary_620121.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95e6a8b2ad65dec7d0a7291b73832da758ae29d9f07b552a9555008b26ebd2ba
description: "Claims adjusters can monitor financials using charts that answer key questions: What are the losses worth and how much of the reserve is left? How much has been spent on loss and expenses payments? How do claim recoveries impact financial exposure? How much of the deductible or limit has a policyholder consumed?"
products:
  - Insurance
release: "264"
---
# Configure the Claim Financial Summary

Claims adjusters can monitor financials using charts that answer key questions: What are the losses worth and how much of the reserve is left? How much has been spent on loss and expenses payments? How do claim recoveries impact financial exposure? How much of the deductible or limit has a policyholder consumed?

1. On a claim, click the quick access menu (the gear icon) and select **Edit Page**.
2. Click the Tabs component, then click **Add Tab**.
3. Click the new tab. For **Tab Label**, enter Summary.
4. Find the **Vlocity Policy Terms Standing** component, then drag it to the new Summary tab.
    
    ![Vlocity Policy Terms Standing component highlighted in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/vlocitypolicytermsstanding.png)
5. Find the **Vlocity Claim Items Chart** component, then drag it to the new Summary tab.
    
    ![Vlocity Claim Items Chart component highlighted in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/vlocityclaimitemschart.png)
6. In the Summary panel, click the Financial Summary chart and select **Vlocity Claim Items Chart** settings.
    
    If your org tracks claim recoveries by using the Claim Recovery object, use these chart settings to control how estimated and actual recovery amounts impact the overall financial exposure calculation.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Include Pursued Recovery</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select this check box to subtract estimated recovery amounts from
                    the Financial Exposure value at the center of the chart.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Include Accepted Recovery</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select this check box to subtract actual recovery amounts from the
                    Financial Exposure value at the center of the chart.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Claim page in Lightning App Builder with Vlocity Claim Items Chart settings highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_financialsummary_recoverysettings.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This applies to the Salesforce FSC ClaimRecovery object, not the vlocity\_ClaimRecovery\_\_c object.
7. Click **Save**.