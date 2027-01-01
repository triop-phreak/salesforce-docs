---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b8e6e0cdb3fb90b0bffcd71b39a35c9abf7f7c30b1c5b38ac763646d3e1a6b9
title: Create a Connected Vehicle Eligibility Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_a_context_definition_for_connected_vehicle_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_context_definition_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da7851624486fe5f1b227e27eb067d4e9df84d4510e9b04b329284639f0115e8
description: Define the context structure that determines the eligibility of the service process product. Create a context definition where the nodes and attributes represent the information used to build and execute the qualification rules procedure. For example, to evaluate the eligibility of a service process based on product attributes, add the Product object as a node and its fields as attributes in the context definition.
products:
  - Automotive
release: "264"
---
# Create a Connected Vehicle Eligibility Context Definition

Define the context structure that determines the eligibility of the service process product. Create a context definition where the nodes and attributes represent the information used to build and execute the qualification rules procedure. For example, to evaluate the eligibility of a service process based on product attributes, add the Product object as a node and its fields as attributes in the context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62936e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62936e63 ">To create a context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62936e63 ">
              <p>Context Service Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> Product Catalog Management Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, enable Context Service in your Salesforce org.

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. Click **New**.
3. For Name, enter VehicleOwnerAgentContext.
4. Enter the effective start and end dates for the definition.
5. To define the relationship between the definition’s nodes, create the definition’s structure.
    1. Add a node named Agent.
        
        The Agent node contains the Id and Department attributes related to a user based on which you want to determine the service process product qualification.
    2. Add a node named Customer.
        
        The Customer node contains the AccountId and CustomerRating attributes related to a customer account based on which you want to determine the service process product qualification. Rating is a custom field that the admin adds to the Account object.
    3. Add a node named Catalog.
        
        The Catalog node contains the CatalogId attribute related to the catalog.
    4. To the Catalog node, add a child node named Category.
        
        The Category node contains the ParentReference and CategoryId attributes related to the category.
    5. To the Category node, add a child node named Category Product.
        
        The CategoryProduct node contains the ParentReference, IsQualified, Code, Name, Reason, CatalogId, ParentProductId, ProductId, and Id attributes related to the product.
6. Click **Next**.
7. For each node, select whether an attribute is used as input, output, or both, and select the data type for each attribute.
8. Click **Next**, and add tags for each node and the node’s attributes.
    
    Tags appear as list variables in versions of the expression sets that are related to context definitions.
9. Save the definition.