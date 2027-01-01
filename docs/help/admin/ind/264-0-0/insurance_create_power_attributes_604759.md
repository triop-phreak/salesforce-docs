---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70a7ba7c42862edb4ba05e94953491dd0b34a25497ff5077fa23dc86a4a521b6
title: Create Power Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_power_attributes_604759.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_power_attributes_604759.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7aaa7d21a1f1b34bb9b0389a8e716820028e816a707a2c52a76a844d3b203c7
description: Use power attributes to track limits, deductibles, copays, coinsurance, and out of pocket maximums. Create power attributes the same way you create regular attributes, in the same attribute categories, and then complete some extra configuration steps.
products:
  - Insurance
release: "264"
---
# Create Power Attributes

Use power attributes to track limits, deductibles, copays, coinsurance, and out of pocket maximums. Create power attributes the same way you create regular attributes, in the same attribute categories, and then complete some extra configuration steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Insurance includes the settings you choose for **Attribute Class**, **Attribute Scope**, **Applicable Actions**, **Applicable Item**, and **Value Type**. They're ready to use without any additional setup or configuration.

1. Follow steps 1 through 10 in [Create Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_create_attributes_604671.htm&release=264.0.0&type=5 "Product attributes define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy.").
2. Select an **Attribute Class**:
    
    - **Limit - Currency**
    - **Limit - Scope Count**
    - **Limit - Claim Line Item Unit Count**
    - **Deductible**
    - **Copay**
    - **Coinsurance**
    - **Out Of Pocket Max**
3. Select an **Attribute Scope**:
    
    - Policy
        
        This power attribute describes a limit or deductible that is the aggregate across a whole policy.
    - Policy Coverage
        
        This power attribute describes a limit or deductible that is aggregated for one coverage on a policy.
    - Claim
        
        This power attribute describes a limit or deductible that applies per claim.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        You can't specify Claim scope for the attribute class **Limit - Scope Count**.
    - Claim Coverage
        
        This power attribute describes a limit or deductible that applies per claim coverages.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Some Attribute Classes must be set to specific Attribute Scopes:
    
    - Out Of Pocket Max
        
        Attribute Scope: Policy or Policy Coverage only
    - Copay
        
        Attribute Scope: Claim or Claim Coverage only
    - Coinsurance
        
        Attribute Scope: Claim or Claim Coverage only
    
    Also, combinations of power attributes matter. When you use Copay or Coinsurance with Deductible, the Attribute Scope of Deductible must be Policy or Policy Coverage.
4. Select **Applicable Actions**.
    
    To choose the appropriate actions, think about when you want your system to evaluate the power attribute:
    
    - When a claim amount is entered (**ClaimLineItemClaimedAmountEntered** action)
    - When a payment is attempted (**PaymentAttempted** action)
    - When a reserve is adjusted (**ReserveAdjustmentAttempted** action)
    
    Each **Attribute Class** has its own set of valid **Applicable Actions**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170607e303">
                  <p style="margin-bottom:0;">Attribute Class</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d170607e309">
                  <p style="margin-bottom:0;">Applicable Actions</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Limit - Currency</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3301656105613814"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3301656105613814">
                    <li>
                      <p>
                        <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>

                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">PaymentAttempted</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">ReserveAdjustmentAttempted</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Limit - Scope Count</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3303312211227626"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3303312211227626">
                    <li>
                      <p>
                        <strong class="uicontrol">PaymentAttempted</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">ReserveAdjustmentAttempted</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Limit - Claim Line Item Unit Count</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3304968316841438"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3304968316841438">
                    <li>
                      <p>
                        <strong class="uicontrol">PaymentAttempted</strong>
                      </p>
                    </li>

                    <li>
                      <p>
                        <strong class="uicontrol">ReserveAdjustmentAttempted</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Deductible</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3306624422455250"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3306624422455250">
                    <li>
                      <p>
                        <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Copay</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3308280528069062"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3308280528069062">
                    <li>
                      <p>
                        <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Coinsurance</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3309936633682874"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm3309936633682874">
                    <li>
                      <p>
                        <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e303 ">
                  <p style="margin-bottom:0;">Out Of Pocket Max</p>
                </td>

                <td data-label="Applicable Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d170607e309 "><a name="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm33011592739296686"><!-- --></a>
                  <ul id="insurance_create_power_attributes_604759__uuid-f8c96768-2f37-2cf9-c59d-84f3e859ddb1_itemizedlist-idm33011592739296686">
                    <li>
                      <p>
                        <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    For Limit - Scope Count and Limit - Claim Line Item Unit Count class attributes, you can choose both **PaymentAttempted** and **ReserveAdjustmentAttempted**.
5. Select an **Applicable Type**:
    
    - **Any**
        
        This power attribute can apply to both people and property. Use for all power attributes that stand alone.
    - **Property**
        
        This power attribute gets applied to property only, not to people. Use this option only for attributes that are part of split-limit attributes on coverage specs and product specs.
    - **Person**
        
        This power attribute gets applied to people only, not property. Use this option only for attributes that are part of split-limit attributes on coverage specs and product specs.
6. Select a **Value Type**:
    
    Select **Number** if this power attribute has one of the following classes:
    
    - **Limit - Scope Count**
    - **Limit - Claim Line Item Unit Count**
    
    - Select Percentage if this power attribute is **Coinsurance** class.
    - For all other power attribute classes, select **Currency**.
7. Enter a **Benefit Type**:
    
    Enter a **Benefit Type** if this power attribute describes a specific benefit type (health and voluntary benefits) or sublimit (individual insurance).
    
    The **Benefit Type** you enter appears on the coverage spec that this **Benefit Type** applies to.
8. Select a **Duration Type**:
    
    - Calendar Year
        
        January 1 through December 31, regardless of when the policy term starts. The first year a policy is effective, all power attributes that use Calendar Year apply the day the policy is issued through December 31. For the first year, this duration is almost always less than 365 days.
        
        Calendar Year resets on January 1. Each year following the first year, the duration is 365 days.
    - Policy Term
        
        The time period defined by the start date and expiration date of a policy.
    - Lifetime
        
        For as long as the policy terms are in force, including after midterm adjustments and renewals.
    - Rolling time period
        
        A number of days or months with a reset at the beginning of the next period.