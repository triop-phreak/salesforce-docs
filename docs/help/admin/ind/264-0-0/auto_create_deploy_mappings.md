---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f766529b9d2177229c80fea2a58498d9f045be13d6a0964ba19a16808352d340
title: Create and Deploy Mappings for Automotive Lead Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_deploy_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_deploy_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d35a117d6f0486902c341b44ade12ea295f3522a5447ac6a9ddcc517d170dd
description: Convert lead line items into opportunity line items and lead preferred sellers into opportunity preferred sellers automatically when you convert a lead into an opportunity. For custom fields ad additional attributes, use the ObjectHierarchyRelationship metadata API to create and deploy field mappings.
products:
  - Automotive
release: "264"
---
# Create and Deploy Mappings for Automotive Lead Management

Convert lead line items into opportunity line items and lead preferred sellers into opportunity preferred sellers automatically when you convert a lead into an opportunity. For custom fields ad additional attributes, use the ObjectHierarchyRelationship metadata API to create and deploy field mappings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71447e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71447e64 ">To create object hierarchy relationship mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71447e64 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

Make sure the Partner Lead Management Default Mappings feature is enabled in your org. To learn which fields get automatically mapped, see [Manage Opportunity Products and Preferred Sellers](https://help.salesforce.com/s/articleView?id=ind.auto_manage_opp_products_sellers.htm&type=5&language=en_US).

1. Create a mapping file for source-to-target object field mappings:
    
    Parent-to-parent mapping is used to convert Lead Line Item to Opportunity Line Item and Lead Preferred Seller to Opportunity Preferred Seller. . In this example, we are mapping the Product Category and Price Type fields from Lead Line Item to the Opportunity Line Item object. For this, we’ve created the custom fields Category and Price Type on the Opportunity Line Item object.
    
    Lead Line Item to Opportunity Line Item mapping:
    
    ```
    <?xml version="1.0" encoding="UTF-8"?>
    <ObjectHierarchyRelationship xmlns="http://soap.sforce.com/2006/04/metadata">
     <parentObjectMapping>
         <inputObject>LeadLineItem</inputObject>
         <outputObject>OpportunityLineItem</outputObject>
           <mappingFields> 
           <inputField>ProductCategory</inputField>
           <outputField>Category</outputField> 
         </mappingFields> 
    
         <mappingFields> 
           <inputField>PriceType</inputField>
           <outputField>PriceType</outputField> 
         </mappingFields> 
    
     </parentObjectMapping>
        <outputPntRelationshipFieldName/>
        <inputObjRecordsGrpFieldName></inputObjRecordsGrpFieldName>
        <parentRecord/>
        <mappingType>ParentToParent</mappingType>
        <usageType>TransformationMapping</usageType>
    </ObjectHierarchyRelationship>
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note Ensure that the value of the Usage Type field in a component file is TransformationMapping.
2. If your org is multicurrency enabled, add the following mappings:
    
    ```
    
         <mappingFields> 
           <inputField>CurrencyIsoCode</inputField>
           <outputField>CurrencyIsoCode</outputField> 
         </mappingFields>
    ```
3. Create a package.xml file, and then store the file in the ObjectHierarchyRelationship folder.
    
    The package.xml file defines the API version of your instance and the metadata type. Here’s a sample package.xml file:
    
    ```
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
            <members>*</members>
            <name>ObjectHierarchyRelationship</name>
        </types>
        <version>56</version>
    </Package>
    ```
4. Structure the folder that contains the mapping file and the package.xml file.
    
    Here’s a sample package structure:
    
    ```
    ObjectHierarchyRelationship
    
    ObjectHierarchyRelationship.settings
    
    package.xml
    ```
5. To deploy the package, make the `deploy ()` API call via an API tool, such as Postman.
    
    When the user converts a lead to an opportunity, the lead line items and lead preferred sellers are automatically also converted into opportunity line items and opportunity preferred sellers. The field mappings are successfully deployed during the conversion. The `/connect/manufacturing/transformations` API behind the scenes successfully executes the conversion of these child records.