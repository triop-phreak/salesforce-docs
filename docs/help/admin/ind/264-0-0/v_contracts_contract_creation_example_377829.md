---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5546b3be4ee3d1284943c8d94df70c261c6e87e32547c43e3365dae62ba5bf76
title: Contract Creation Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_creation_example_377829.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_creation_example_377829.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ace61d8476b48e3356f9da0ef5cd25faa9e53de71892ebb14840cb9dc28a2851
description: Create and edit a contract from an insurance quote.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Creation Example

Create and edit a contract from an insurance quote.

1. Create a quote.
2. Click **Product Selection** to add products to the quote, for example **Core Customizable HMO** and **Core Customizable PPO**.
    
    Some products recommend other products. For example, Core Customizable HMO recommends 24x7 Care and CVS-Caremark PBM.
    
    ![Cart screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_cart_recommendedproducts.jpg)
3. Add the recommended products.
4. Add life insurance, for example, **Group Life**.
    
    ![Insurance Group Life cart screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_cart_grouplife.jpg)
5. When you are finished adding products, click **Next**.
    
    Vlocity associates the products with the quote.
6. Click **Save**.
    
    The **Configure Your Products** page opens. The options here depend on many factors, including the products you selected.
    
    ![Core customize HMO screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_configurehmo.jpg)
7. When you are finished configuring the products, click **Save Configuration**.
    
    Vlocity adds the products to the **Quote Line Items** related list. Any override requests appear in the **Quote Attribute Override Request** related list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Override requests use the standard Salesforce approval workflow.
    
    ![Quote line items and quote attribute screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_quotelineitems_overriderequests_edit.jpg)
8. Click **Quote to Contract**.
    
    The Generating a Contract Omniscript starts.
9. Read the instructions and click **Next**.
10. Select the products to add to the contract. Do not select Group Life Insurance.
11. Click **Next**.
    
    Because you chose not to include Group Life Insurance, you must complete Step 3 - Reason for Unselected Products.
    
    ![Step 3 - Reason for unselected products screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_step3_reasonforunselect.jpg)
12. Select the reason that you did not include the specified product.
13. Select **Keeping Current Carrier**.
    
    What you select determines what options are available next.
14. Enter the **Coverage End Date**.
    
    ![Reason for unselected products screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_step3_reasonforunselect_date.jpg)
15. Click **Next**.
16. Select a contract document template.
    
    ![Select contract template screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_step4_selectcontracttemplate.jpg)
17. Click **Generate Document**.
18. After the document has been generated, click **Next**.
19. Click **Check Out to Customize**.
20. Click **Continue**.
    
    ![Plan summary screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_contract_editplansummary.jpg)
    
    You can edit the contract in the web browser window. When you do so, Vlocity CLM tracks changes. For more information, see [Customizing a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_a_contract_document_379140.htm&release=264.0.0&type=5 "Customize a contract by changing the contract document. You can start a contract with a document template, but you usually need to edit, or customize, the specific contract. You check out a contract to customize it, ensuring that versions are managed properly. When you check out a contract document, sections that appear in gray are restricted. You cannot change them. When you are finished customizing a contract document, you save it and check it in.").
    
    ![Example of Anthem contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_ins_anthemcontractgray_edit.jpg)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    You cannot edit the gray text in a contract document. Gray text indicates a restricted clause. For more information, see [Creating a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_clause_370058.htm&release=264.0.0&type=5 "Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses.").
21. Click **Save All Sections**.
22. Click **Close**.
23. Click **Check In**.
    
    The Contract Document is now Version 2. Version 1 remains attached to the contract record, however.