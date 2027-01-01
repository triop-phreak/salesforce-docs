---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 022dae36d545b34b900df28d44ad3d19b00fee2aeec82c36df1e02d0f8042666
title: Attribute Mapping in Qualification Rule Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_attribute_mapping_in_qualification_rule_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_mapping_in_qualification_rule_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddf80b7b1e36972323d59453ac1d768c8158b29f9a8a9c6cc2551c634b2ec9c1
description: In your qualification rule procedures, you must map specific attributes from the context definition to the corresponding decision table fields based on the type of the qualification element. In addition, you must map your custom attributes that must be used to evaluate qualification.
products:
  - Revenue Cloud
release: "264"
---
# Attribute Mapping in Qualification Rule Procedures

In your qualification rule procedures, you must map specific attributes from the context definition to the corresponding decision table fields based on the type of the qualification element. In addition, you must map your custom attributes that must be used to evaluate qualification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Here’s a table that lists the attributes that you must map based on the type of the qualification element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.9811320754717%">
          <col style="width:15.723270440251572%">
          <col style="width:23.427672955974842%">
          <col style="width:43.867924528301884%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197261e69">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197261e72">Node Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197261e75">Attribute Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197261e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d197261e69 ">Product Category Qualification or Disqualification</td>

            <td data-label="Node Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d197261e72 ">Category</td>

            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">CategoryID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Category field of the input parameter of the custom element in the
              procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">IsCategoryQualified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Qualified or Disqualified field of the output parameter of the custom
              element in the procedure. The product category is qualified when the value is True or Null,
              and disqualified when the value is False. The CategoryDisqualificationReason field populates
              the disqualification reason when this attribute is False.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">CategoryDisqualificationReason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Reason field of the output parameter of the custom element in the
              procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">CurrentDate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the EffectiveFromDate and EffectiveToDate field of the input parameter of
              the custom element in the procedure. The CurrentDate attribute is of the format
              ‘YYYY-MM-DD’. </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d197261e69 ">Product Qualification or Disqualification</td>

            <td data-label="Node Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d197261e72 ">CategoryProduct</td>

            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">ProductId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Product field of the input parameter of the custom element in the
              procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">RootProductId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Root Product field of the input parameter of the custom element in
              the procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">ParentProductId</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Parent Product field of the input parameter of the custom element in
              the procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">IsQualified</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Qualified or Disqualified field of the output parameter of the custom
              element in the procedure. The product is qualified when the value is True or Null, and
              disqualified when the value is False. The Reason field stores the disqualification reason
              when this attribute is False.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the Reason field of the output parameter of the custom element in the
              procedure.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e75 ">CurrentDate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197261e78 ">Is mapped to the EffectiveFromDate and EffectiveToDate field of the input parameter of
              the custom element in the procedure. The CurrentDate attribute is of the format
              ‘YYYY-MM-DD’.</td>

          </tr>
        </tbody>
      </table>