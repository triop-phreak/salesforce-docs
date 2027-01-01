---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 661fc6cc26440dbbac8b857d8d21cdb29d2975382d150082f84735bcb8827210
title: Create Procedure Plan Definitions by Using Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_procedure_plan_defintions_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plan_defintions_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a649c14d81a837666d221cf71dd3f5a746d2c843b4448679d8d93a3959bdaaa7
description: A procedure plan definition template only stores the sequence of the procedure plan sections. You can modify the template to add a context definition and appropriate procedures within the procedure plan section based on your business needs.
products:
  - Revenue Cloud
release: "264"
---
# Create Procedure Plan Definitions by Using Templates

A procedure plan definition template only stores the sequence of the procedure plan sections. You can modify the template to add a context definition and appropriate procedures within the procedure plan section based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38338e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38338e77 ">To create and update procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38338e77 ">
              <p>Procedure Plan Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38338e77 ">To set up product discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38338e77 ">
              <p><span>Manage Product Index and Search</span></p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>View Product Catalog</span></p>
            </td>

          </tr>
        </tbody>
      </table>

For example, users of Salesforce Pricing can use the **Default Procedure Plan Definition Template** and Product Catalog Management users can use the **Default Product Discovery Procedure Plan Definition Template**. They can add their context definition and the procedures that they need and then save the context definition as a procedure definition for their organization.

1. From Setup, in the Quick Find box, enter Procedure Plan Definition Templates, and then select **Procedure Plan Definition Templates**.
2. Select a template.
3. Specify your context definition.
    
    If necessary, set the context mapping to read and save data from a mapped object.
4. Modify your procedures in the Procedure Plan Sections.
5. To set the order that the procedures are executed in, select **Manage Sections**.
    
    To set the execution order of your procedures, select ![Drag icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_drag_icon.png) and drag your procedure sections.
6. Save your template as a new procedure plan definition record.

Your new procedure plan definition record appears in the Procedure Plan Definitions list. To view the list, go to Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select **Procedure Plan Definitions**.