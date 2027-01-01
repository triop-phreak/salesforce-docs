---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c411d278cdfec372f85185a21da5333509e5716472d855a5e36d2fd2ad638a6f
title: Add Plan Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_plan_benefits_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_plan_benefits_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 969b2ed8be35cf18a5e4352bf3803840cd62fc9ac76144268b1cb2e93ef5b518
description: Add benefits to an insurance policy coverage record.
products:
  - Insurance
release: "264"
---
# Add Plan Benefits

Add benefits to an insurance policy coverage record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256799e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256799e71 ">To add plan benefits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256799e71 ">Insurance Policy Management User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Insurance Policies**, and then from the Insurance Policy Coverages related list, select the coverage record.
2. From the insurance coverage record page, select the **Plan benefits** tab, and click **Add**.
3. Select the tier structure, and click **Next**.
4. Enter the required information in the respective sections. For example, enter the tier names in the Tier Details section and plan information in the General Plan Information section.
    
    These sections appear based on the Product Component Groups configured for the benefit.
    
    - Fields marked with (\*) are required and must be completed.
    - Default values are prepopulated for applicable attributes during creation.
    - Supported input types include checkbox, date, and datetime fields.
5. Save your changes.
    
    - If required fields are missing, inline error messages are displayed.
    - You’re automatically redirected to the first incomplete required field.
    
    A message confirms that the benefits are added.

- **[Guidelines for Managing Plan Benefit Attributes](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_guidelines_for_managing_plan_benefit_attributes.htm&release=264.0.0&type=5)**  
    Understand the rules governing attribute enforcement, default value behaviors, and UI validation logic when creating or updating plan benefits.