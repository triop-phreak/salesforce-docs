---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d8b0c9f1afd650b06b1aab5214ffcf66cdc2572c04a6ca5d6f37da2fb2160c
title: Configure Apex Hooks in a Product Discovery Procedure Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_apex_hooks_in_a_product_discovery_procedure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_apex_hooks_in_a_product_discovery_procedure_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70b01bcffd9eeeda97c753d0d73b862114656a7c76822d4e18c07f6ba3e4cee
description: Use Apex sections in a Product Discovery procedure plan to run custom pricing logic, such as fetching prices from an external system. The order of Apex and Pricing sections determines how prices are applied. You can include multiple Pricing and Apex sections, but only one Qualification section.
products:
  - Revenue Cloud
release: "264"
---
# Configure Apex Hooks in a Product Discovery Procedure Plan

Use Apex sections in a Product Discovery procedure plan to run custom pricing logic, such as fetching prices from an external system. The order of Apex and Pricing sections determines how prices are applied. You can include multiple Pricing and Apex sections, but only one Qualification section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164050e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">Salesforce Pricing Design Time User or Procedure Plan Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">Salesforce Pricing Run Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">To define, edit, delete, set security, and set version settings for Apex
              classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164050e61 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

- Make sure the Apex class implements `RevSignaling.SignalingApexProcessor`.
- Confirm that the class is packaged and available in your org namespace.
- Make sure the `External ID` field is populated for your `Product2` records if used in pricing.
- Only one Qualification section is supported. You can include multiple Pricing and Apex sections.
- To create a procedure plan and add base sections, see [Creating Procedure Plan Definitions Using Templates](https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plans.htm&language=en_US).

1. From **Setup**, in the Quick Find box, enter Apex, then select **Apex Classes**.
2. Select **New** to create a new Apex class.
3. In the class editor, enter the class definition and save the definition. When you activate a procedure plan, Salesforce checks the order of Qualification, Pricing, and Apex sections. Activation fails if the order doesn’t follow the supported sequence.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Examples of supported and unsupported section orders:

- Supported: Apex , Pricing , Apex
- Supported: Apex , Apex , Pricing
- Supported: Apex , Apex , Pricing , Apex , Apex
- Supported: Apex , Apex , Pricing , Pricing , Apex , Apex
- Unsupported: Apex , Pricing , Apex , Pricing , Apex
- Unsupported: Apex , Pricing , Apex , Apex , Pricing , Apex