---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28c7c9b46218cd983d6377af0eb5211fe73ee61032a76dd3531d35440e987c30
title: Create a Custom Procedure Plan Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_a_custom_procedure_plan_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b65f4e67698432d2ce87fafa3caec6cb993126ee97ff89de02076ed0f2b139f
description: Create custom procedure plan definitions that contain only selected types of procedures. You can further filter these definitions by configuring multiple criteria and conditions within a procedure.
products:
  - Revenue Cloud
release: "264"
---
# Create a Custom Procedure Plan Definition

Create custom procedure plan definitions that contain only selected types of procedures. You can further filter these definitions by configuring multiple criteria and conditions within a procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247928e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247928e77 ">To create and update procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247928e77 ">
              <p>Procedure Plan Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select **Procedure Plan Definitions**.
2. Select **New**, provide the procedure plan definition details, and save the details to create your procedure.
    
    The Primary Object field is optional. However, if you don’t provide a source object, you can’t create a procedure with rule-based criteria.
    
    The Subtype field is optional. To apply the procedure plan to a specific industry or vertical use case, enter the information in the optional Subtype field. If you set up a procedure plan with a Subtype, legacy records that match via Process Type won't be used for pricing, whether they're active or inactive. This behavior is by design.
3. Open the newly created procedure plan definition.
4. If necessary, set the context mapping to read and save data from a mapped object.
    
    The context definition that you select when you create the procedure plan definition record is auto-populated.
5. To add the procedures that you want in the Procedure Plan Sections, select **Add**.
6. Specify the procedure plan section that you want to create.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d247928e164-option" id="d247928e168">Standard</th><td style="vertical-align:top;" headers="d247928e164-desc d247928e168">Choose from a list of default procedure plans included with <span>Revenue Cloud</span>, filtered by their usage type.</td></tr><tr class=""><th style="vertical-align:top;" headers="d247928e164-option" id="d247928e180">Custom</th><td style="vertical-align:top;" headers="d247928e164-desc d247928e180">Configure your procedure without a usage type filter.</td></tr></tbody></table>
7. To map your procedure to different stages of the business lifecycle, associate your procedure with a phase.
8. Based on the procedure plan section that you selected, set a resolution type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d247928e200-option" id="d247928e204">Default</th><td style="vertical-align:top;" headers="d247928e200-desc d247928e204">Select a procedure from the list of procedures available in your org.</td></tr><tr class=""><th style="vertical-align:top;" headers="d247928e200-option" id="d247928e213">Rule-Based</th><td style="vertical-align:top;" headers="d247928e200-desc d247928e213">Set selection criteria to verify how a procedure can be configured for a selected procedure plan section record.</td></tr></tbody></table>
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important Ensure that the context definition related to your procedure plan definition and pricing procedures is the same.
9. To set the order that the procedures are executed in, select **Manage Sections**.
10. If necessary, modify the effective date ranges for this procedure plan definition record.
11. Save your changes and activate the definition of your procedure plan.