---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ae7d675da3269d64b22dab359744e06e42eac4eaa6674348b9e8f68eb83e3c
title: Create a Multilevel Hierarchy Transformation for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_multilevel_hierarchy_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_multilevel_hierarchy_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2d15ebb6b462a3811290cb94870942348a7d23b0c39a6bca98f25cef2f932e
description: Create a nested hierarchy across groups, bundles, and products.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Multilevel Hierarchy Transformation for Document Generation

Create a nested hierarchy across groups, bundles, and products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13386e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13386e73 ">To configure multilevel hierarchy transformation for Document Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13386e73 ">DocGen Designer with Admin Persona</td>

          </tr>
        </tbody>
      </table>

Use Case: A quote contains parent groups and child groups, bundles within groups, nested bundle items, and standalone products. Use multilevel hierarchy transformation to represent relationships such as Quote → Quote Line Group → Quote Line Item and show nested structures in the document output.

Before you begin:

- Make sure that you’ve [Set Up Data Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_basicsetup.htm&release=264.0.0&type=5 "Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.").
- Make sure you’ve a template that supports a nested hierarchy by using children.

1. Create a quote with groups, bundles, and nested items.
    
    ![Quote line items showing groups, bundles, and nested products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_one.png)
2. Open the context definition.
3. Add nodes.
    
    Each node represents a dataset that DPE processes independently. These nodes become Data Source Subtype nodes during transformation.
    
    1. Quote
    2. Quote Line Group
    3. Quote Line Item
4. Add relationship fields.
    
    Hierarchy is built by using these identifiers. Parent Quote Line Group ID and Parent Quote Line Item ID turn on multilevel and self-referencing relationships such as group → subgroup → bundle.
    
    1. Quote ID
    2. Quote Line Group ID
    3. Parent Quote Line Group ID
    4. Quote Line Item ID
    5. Parent Quote Line Item ID
5. Configure field mappings.
    
    DPE doesn’t infer relationships automatically. These mappings explicitly define how nodes connect, enabling correct parent-child linking across multiple levels.
    
    1. In quote, map Quote ID to ID
        
        ![Field mapping for Quote showing Quote ID mapped to ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_five_a.png)
    2. In quote Line Group, map these references.
        
        - Parent Reference in Quote Line Group to Quote ID
        - Map Quote Line Group ID to ID
        - Map Parent Quote Line Group ID to Parent Quote Line Group ID
            
            ![Field mapping for Quote Line Group showing Parent Reference mapped to Quote ID and Quote Line Group ID mapped to ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_five_b.png)
    3. In quote line item, map these references.
        
        - Parent Reference in Quote Line Item to Quote Line Group ID
        - Map Parent Quote Line Item ID to Parent Quote Line Item ID
            
            ![Field mapping for Quote Line Item showing Parent Reference and Parent Quote Line Item ID mapped for hierarchy relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_five_c.png)
6. From the Transform tab, select the transform you created.
    
    When you open the DPE definition from the Transform tab, the Data Source node is preconfigured with the context data structure. It uses context as the source type, the selected context definition as the source object. It retrieves context data at run time based on the provided identifier, such as a Quote ID.
    
    The Data Source node and Data Source Subtype nodes are preconfigured and mapped to the context definition to retrieve context data at run time by using the Context Instance Identifier, such as the Quote ID.
7. Configure JSON writebacks:
    
    Each level must independently define its hierarchy.
    
    1. Quote Writeback
        
        Quote is the root object and doesn’t require hierarchy. It acts as the container for all child records.
        
        - For Source Node, select **Quote**.
        - For Target Type, select **JSON**.
        - For JSON Structure, select **Simple**.
    2. Quote Line Group Writeback
        
        Quote Line Group contains self-referencing relationships (group → child group). Hierarchy structure enables nesting across multiple group levels.
        
        - For Source Node, select **Quote**.
        - For Target Type, select **JSON**
        - For JSON Structure, select **Hierarchy**
        - Enter a JSON name.
        - To configure the hierarchy configuration, set Parent Identifier to Parent Quote Line Group ID, and Record Identifier to Quote Line Group ID. Parent Identifier defines the parent-child relationship, and Record Identifier uniquely identifies each node. Together, they allow DPE to construct the hierarchy tree.
    3. Quote Line Item Writeback
        
        Quote Line Item supports nested bundles. This configuration preserves the bundle → sub-bundle → product hierarchy.
        
        - For Target Type, select **JSON**.
        - For JSON Structure, select **Hierarchy**.
        - Enter a JSON name.
        - Set Parent Identifier to Parent Quote Line Item ID, and Record Identifier to Quote Line Item ID to configure the hierarchy configuration.
8. Configure a Composite Writeback node:
    
    Sequence defines how data is nested in the final JSON. Process parent nodes before child nodes.
    
    ![Composite Writeback configuration showing sequence Quote to Quote Line Group to Quote Line Item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_eight.png)
    
    1. Set Target Type to **JSON**
    2. Define the sequence as Quote → Quote Line Group → Quote Line Item
    3. Map relationships:
        
        This mapping links datasets across levels. Without it, child nodes don’t attach to their correct parent hierarchy.
        
        - Parent Field: Quote ID → Node Field: Parent Reference (Quote Line Group)
        - Parent Field: Quote Line Group ID → Node Field: Parent Reference (Quote Line Item)
9. Save and activate the transformation.
    
    ![Data Processing Engine flow showing data source, subtype nodes, writebacks, and final output.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_nine.png)
10. Generate a document using the transformation.
    1. In the document template, for Context Transformation Name, select the transformation.
    2. Make sure the template is configured to use nested structures such as related records and children to render hierarchy levels.
        
        DPE outputs a hierarchy in JSON by using related records (first level) and children (nested levels). The template must match this structure to render correctly.
    3. Configure the template to show grouped sections by using the grouping field as the header.
        
        The template must reference the calculated field by using the alias defined in the formula node. The alias must exactly match the field name in the JSON output.
    4. For the input, enter the Quote ID.
        
        The Quote ID acts as the Context Instance Identifier to retrieve and transform data at run time.
    5. Generate the document.
        
        ![Template output with the multilevel hierarchy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/multilevel_hierarchy/sf_docgen_multilevel_hierarchy_twelve.png)