---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 058d2e3fa77398fcd13275ee615fb720fe4906c04cb4edbfd6509e87c9703bd5
title: Create a Hierarchy Transformation for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_hierarchy_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_hierarchy_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0501b99ef877a913e464936145d2c67c2008710c9de2623e9e7ab62d07dc699e
description: Use a parent–child transformation to turn source data from records in your org into a hierarchy for document generation, so repeating sections and tables can show parent and child records the way you model relationships in Salesforce. The structure can follow a single object, for example, a parent record and its child records or a chain of related objects and record relationships such as a header and lines, or region and subordinate levels. The document output reflects that hierarchy instead of a flat list of line items or fields.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Hierarchy Transformation for Document Generation

Use a parent–child transformation to turn source data from records in your org into a hierarchy for document generation, so repeating sections and tables can show parent and child records the way you model relationships in Salesforce. The structure can follow a single object, for example, a parent record and its child records or a chain of related objects and record relationships such as a header and lines, or region and subordinate levels. The document output reflects that hierarchy instead of a flat list of line items or fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14777e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14777e73 ">To configure a hierarchy transformation for Document Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14777e73 ">DocGen Designer with Admin Persona</td>

          </tr>
        </tbody>
      </table>

Use Case: A quote contains standalone products, such as monitor and headset, as well as bundle products such as Laptop Pro Bundle that includes items like laptop and mouse. Use hierarchy transformation to show bundle items under their parent product while keeping standalone items separate in the document output.

Before you begin, make sure that you’ve [Set Up Data Transformation for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_basicsetup.htm&release=264.0.0&type=5 "Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.").

1. Create a document template that supports hierarchical data using children or related records.
    
    This example creates a template for a product quote. You can have up to five levels of nesting.
    
    ![Document template with hierarchical data using children and related records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_one.png)
2. Create a quote with standalone and bundled quote line items.
    
    ![Quote line items showing standalone products and bundle products with pricing and quantity values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_two.png)
3. In the Context Definition, add the nodes to define the parent-child relationships in the hierarchy.
    
    Each node represents a dataset to transform in DPE. In this example, the notes are Quote and Quote Line Item. These nodes later become Data Source Subtype nodes in DPE.
4. Add relationship fields required for hierarchy.
    
    The system doesn’t automatically infer hierarchy. These fields explicitly define how records relate to each other. Parent quote line item ID enables self-referencing relationships required for bundle structures.
    
    1. Quote ID
    2. Parent Quote Line Item ID
        
        ![Context Definition showing field mapping for Quote and Quote Line Item, including Parent Reference and identifier fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_four_b.png)
5. Configure field mapping to identify the parent-child links.
    
    DPE relies on mapped fields to build relationships. If these fields aren’t mapped, hierarchy construction fails because DPE can’t identify parent-child links.
    
    1. Map Quote ID to ID
    2. Map Parent Reference to Quote ID
    3. Map QuoteLineItemId to Quote Line Item ID
    4. Map Parent Quote Line Item ID to Parent Quote Line Item ID
        
        ![Field mapping for Quote and Quote Line Item showing identifier and parent reference fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_five_d.png)
6. On the Transform tab, select the transform that you created.
    
    When you open the DPE definition from the Transform tab, the Data Source node is preconfigured with the context data structure. It uses context as the source type, the selected context definition as the source object. It retrieves context data at run time based on the provided identifier, such as a quote ID.
    
    The Data Source node and Data Source Subtype nodes are preconfigured and mapped to the context definition to retrieve context data at run time by using the Context Instance Identifier, such as the Quote ID.
7. Configure the Quote writeback.
    
    Because Quote is the root object, use a simple JSON structure to make sure that the parent-level data remains flat and acts as the container for the child records.
    
    1. For Source Node, select **Quote**.
    2. For Target Type, select **JSON**.
    3. For JSON Structuree, select **Simple**,
    4. Enter a JSON name.
    5. Under Field Mapping, map only the required fields.
        
        Only selected fields are passed to downstream nodes and included in the final JSON output. Including unnecessary fields increases the payload and impacts performance.
8. Configure Quote Line Item writeback.
    
    Hierarchy structure is required to represent bundle relationships. Quote Line Item contains self-referencing data, which convert into nested JSON.
    
    1. For Source Node, select **Quote**.
    2. For Target Type, select **JSON**
    3. For JSON Structure, select **Hierarchy**
    4. Enter a JSON name.
    5. Under Field Mapping, map only the required fields.
    6. To configure the hierarchy configuration, set Parent Identifier to Parent Quote Line Item ID, and Record Identifier to Quote Line Item ID.
        
        Parent Identifier defines the parent-child relationship, and Record Identifier uniquely identifies each node. Together, they help DPE to construct the hierarchy tree.
9. Configure Composite Writeback node.
    
    Composite Writeback combines multiple writebacks into a single structured JSON output. Without it, DPE can’t merge Quote and Quote Line Item data into one hierarchy.
    
    ![Composite Writeback configuration showing sequence from Quote to Quote Line Item with parent-child mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_eleven.png)
    
    1. Define the sequence as Quote → Quote Line Item.
        
        The sequence defines the nesting order in the final JSON. Parent objects must appear before child objects.
    2. Map Parent Field to Quote ID
    3. Map Node Field to Parent Reference
        
        This mapping links child records (Quote Line Items) to their parent (Quote). Without this mapping, child records won’t be attached to the correct parent node.
    4. For Target Type, select **JSON**.
10. Save and activate the transformation.
    
    ![Hierarchy transformation for the quote example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_hierarchy_twelve.png)
11. Generate a document using the transformation.
    1. In the document template, for Context Transformation Name, select the transformation.
    2. For the input, enter the Quote ID.
        
        The Quote ID acts as the Context Instance Identifier to retrieve and transform data at run time.
    3. Generate the document.
        
        ![Template output with the hierarchy tranformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/context_transformation/hierarchy/sf_docgen_multilevel_hierarchy_fourteen.png)