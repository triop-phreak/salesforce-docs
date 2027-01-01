---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 445f57f6d8b355ec92c6eb4dc510afe0459ee1949f3272a752ad0606b4ff6426
title: Define Account Plan Objective Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_create_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_create_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2395ccaac4b45dac69e933caae615be395c3f82d9578bd055816643f7b63a05
description: Track the progress of the account plan objective by defining measures from the account plan objective Lightning page. Create manual measures that you update as progress is made, or use calculation definitions to automatically calculate measure values from related case, opportunity, or financial deal records. Visualize the progress of each measure with progress ring indicators. You can also create objective measures directly from the Account Plan Lightning page.
products:
  - Financial Services
release: "264"
---
# Define Account Plan Objective Measures

Track the progress of the account plan objective by defining measures from the account plan objective Lightning page. Create manual measures that you update as progress is made, or use calculation definitions to automatically calculate measure values from related case, opportunity, or financial deal records. Visualize the progress of each measure with progress ring indicators. You can also create objective measures directly from the Account Plan Lightning page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

Prerequisites:

- To use calculation definitions with financial deals, enable Financial Deal Management. See [Enable Financial Deal Management](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_deal_management.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Use a guided flow to define the measures for an objective and link related records all at once, maintaining context throughout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88762e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88762e78 ">To access business relationship plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88762e78 ">
              <p style="margin-bottom:0;">FSC Sales permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Plan Objectives**.
    
    If you're using the Account Plan Lightning page, from the App Launcher, find and select Commercial Banking, and then open Account Plan Objectives.
2. Open the account plan objective record page, go to the FSCAccountPlanObjectiveMeasure flexcard, and then click **New**.
3. Enter a name for the account plan objective measure.
4. Specify the value type and target value.
5. Optionally, select a calculation definition.
    
    - To track revenue or fee goals from financial deals, select **Financial Deal Revenue Targets** or **Financial Deal Fee Growth**. These ready-to-use definitions are deployed when you enable Account Plans.
    - If you select a calculation definition, leave the Current Value field blank. The system automatically calculates the current value from the related records that you associate in the next steps.
    - If you enter values manually, leave the Calculation Definition field blank and enter a Current Value. You must update this value manually as progress is made.
6. Click **Proceed**.
7. Select the object type and the records that you want to associate with the account plan objective measure.
    
    If you selected **Financial Deal Revenue Targets** or **Financial Deal Fee Growth**, select the related financial deals. For another calculation definition, associate records of the object type specified in the definition. The calculation definition uses these records to automatically calculate the measure's current value.
8. Save your changes.
9. To edit the account plan objective measure record, click **Edit** on the FSCAccountPlanObjectiveMeasure flexcard.
10. Make the changes, and click **Proceed** to update the related reference records.
11. Select the object and update the related records that you want to associate with the account plan objective measure.
    
    You can add, remove, or change the associated records. If you're using a calculation definition, the measure's current value updates automatically based on the new record selection.
12. Save your changes.
    
    You created the account plan objective measure. If you selected a calculation definition, the system calculates the current value nightly based on the associated records.

#### See Also

- [Account Plan Calculation Definitions with Financial Deals](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_calculation_definitions.htm&release=264.0.0&type=5 "Use the ready-to-use calculation definitions for financial deals to automatically track revenue and fee goals in account plan objective measures. The definitions aggregate data from active financial deal records, so relationship managers don't have to update measure values manually.")