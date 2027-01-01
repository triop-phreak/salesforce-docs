---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9842ff56e1bd570df8efcd6e26dff21bdbd89402fb9e4d934d3b5fcab69732
title: Create a Group by Transformation for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_groupby_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_groupby_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6f48278ab804ae9ad2a8cad945fe2b1235da1c3acb59979643e61e87c854762
description: Group line items based on selling model type.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Group by Transformation for Document Generation

Group line items based on selling model type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21410e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21410e73 ">To configure group transformation for Document Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21410e73 ">DocGen Designer with Admin Persona</td>

          </tr>
        </tbody>
      </table>

Use Case: A quote contains five line items, where three line items have selling model type set to evergreen and two line items have selling model type set to term defined. Use Group By transformation to show line items grouped by the model type in the document output.

Before you begin:

- Make sure that you’ve [Set Up Data Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_basicsetup.htm&release=264.0.0&type=5 "Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.").
- Make sure you’ve a template that supports grouped sections.

1. Create a quote with varied selling model types.
    
    ![Quote line items showing Selling Model Type values such as Evergreen and TermDefined.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_one.png)
2. Open the context definition.
3. Add nodes.
    
    ![Context Definition showing Quote Line Item node configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_three.png)
    
    1. Quote
    2. Quote Line Item
4. Map the required fields in the Quote Line Item, including selling model types.
    
    Grouping depends on the mapped attribute.
    
    ![Context Definition showing field mapping for Quote Line Item, including Selling Model Type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_four.png)
5. From the Transform tab, select the transform you created.
    
    When you open the DPE definition from the Transform tab, the Data Source node is preconfigured with the context data structure. It uses context as the source type, the selected context definition as the source object. It retrieves context data at run time based on the provided identifier, such as a Quote ID.
    
    The Data Source node and Data Source Subtype nodes are preconfigured and mapped to the context definition to retrieve context data at run time by using the Context Instance Identifier, such as the Quote ID.
6. Configure JSON writebacks.
    
    Make sure that the model type is mapped in the context definition and selected in the subtype node.
    
    1. Quote Writeback
        
        Quote is the root object and doesn’t require hierarchy. It acts as the container for all child records.
        
        - For Source Node, select **Quote**
        - For Target Type, select **JSON**
        - For JSON Structure, select **Simple**
    2. Quote Line Item Writeback
        
        Quote Line Item is grouped based on selling model type to organize records into sections.
        
        - For Source Node, select **QuoteLineItem**.
        - For Target Type, select **JSON**
        - Enter a JSON name.
        - For JSON Structure, select **Group**
        - Enter a JSON name.
        - For Group By, select **Selling Model Type** to configure the group configuration.
7. Configure a Composite Writeback node.
    
    Sequence defines how data is nested in the final JSON. Parent nodes must be processed before child nodes.
    
    1. For Target Type, select **JSON**
    2. Define the sequence as Quote → Quote Line Item.
    3. Map Node Field to ParentReference (Quote Line Item field).
        
        This mapping links datasets across levels. Without it, child nodes don’t attach to their correct parent hierarchy.
        
        ![Composite Writeback configuration showing sequence Quote to Quote Line Item with parent reference mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_seven_c.png)
        
        - Map Parent Field to Quote ID
        - Map Node Field to Parent Reference
8. Save and activate the transformation.
    
    ![Data Processing Engine flow showing Quote and Quote Line Item subtype nodes, writebacks, and final composite output.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_eight.png)
9. Generate a document using the transformation.
    1. In the document template, for Context Transformation Name, select the transformation.
    2. Make sure that the template tokens align with the grouped JSON structure.
    3. Configure the template to show grouped sections by using the grouping field as the header.
        
        The template must reference the calculated field by using the alias defined in the formula node. The alias must exactly match the field name in the JSON output.
    4. For the input, enter the Quote ID.
        
        The Quote ID acts as the Context Instance Identifier to retrieve and transform data at run time.
    5. Generate the document.
        
        ![Generated document showing line items grouped by Selling Model Type into separate sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/group_by/sf_docgen_group_by_twelve.png)
        
        Line items are grouped based on selling model type. Evergreen items appear together in one section, and term-defined items appear together in a separate section.