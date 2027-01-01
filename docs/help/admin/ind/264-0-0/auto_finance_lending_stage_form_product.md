---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3071cdd9a83a7d389f3871e1f1aab48bb24538b7d5fd1bf29e0314f2a3ac92cd
title: Map Form Stages to Form Product Stages for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_form_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_form_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd72c0087f38e50a8436139a21049013e5c009ebe8c0ea87bd3eed13e97ab4f
description: Create a decision matrix to map the Stage field on an Application Form Product record to the Stage field on an Application Form record. The application form product's stages are sub-stages of the related application form's stages. For example, the Contract Generation, Contract In Review, Awaiting Signature, and Signature Complete stages of an application form product are all mapped to the Closing stage of an application form.
products:
  - Automotive
release: "264"
---
# Map Form Stages to Form Product Stages for Vehicle and Asset Lending

Create a decision matrix to map the Stage field on an Application Form Product record to the Stage field on an Application Form record. The application form product's stages are sub-stages of the related application form's stages. For example, the Contract Generation, Contract In Review, Awaiting Signature, and Signature Complete stages of an application form product are all mapped to the Closing stage of an application form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75909e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75909e63 ">To create a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75909e63 ">Rule Designer Admin permission set</td>

          </tr>
        </tbody>
      </table>

Enable Business Rules Engine in your org.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix**, and then click **Next**.
4. Enter a name.
    
    For example, enter AFPStage\_To\_AFStage as the name.
5. Select **Standard** as the type.
6. Save your changes.
7. Go to the Related tab.
8. On the Decision Matrix Versions tab, select the **AFPStage\_To\_AFStage V1** version.
9. Click **Add Column** and provide these values.
    1. For Column Header, enter ApplicationFormProductStage.
    2. For Header Type, select **Input**.
    3. For Data Type, select **Text**.
10. Click **Add Column** and provide these values.
    1. For Column Header, enter ApplicationFormStage.
    2. For Header Type, select **Output**.
    3. For Data Type, select **Text**.
11. Click **Done**.
12. Save your changes.
13. Click **Add Row**.
14. Enter the details as provided in the table.
    
     
    | ApplicationFormProductStage | ApplicationFormStage |
    | --- | --- |
    | Auto Approved | Decision |
    | Auto Rejected | Decision |
    | Awaiting Signature | Closing |
    | Book to Core | Book to Core |
    | Contract Generation | Closing |
    | Contract In review | Closing |
    | Customer Approved | Decision |
    | Customer Rejected | Decision |
    | In Review | In Review |
    | Intake | Intake |
    | Need More Info | Submitted |
    | Signature Complete | Closing |
    | Submitted | Submitted |
    | Underwriter Approved | Decision |
    | Underwriter Rejected | Decision |
15. Save your changes.
16. Click **Activate**.