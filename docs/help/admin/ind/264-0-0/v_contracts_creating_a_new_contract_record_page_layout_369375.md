---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7bc5d40d86d74eb133919326f6b26427dc6d1274a34536e89cdbfa0780de183
title: Creating a New Contract Record Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_new_contract_record_page_layout_369375.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_new_contract_record_page_layout_369375.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e51ecc036bf2d32bcc35705d2fdd67d9cfa6d25868f8698df026002752a5659
description: "The Contract page layout must contain these two Visualforce pages: ContractActionBar displays the action buttons at the top of the contract and ContractDocumentNewDisplay displays the contract document management component. The default Contract record detail page includes these sections actions, contract documents, contract line items, approval history, replacement contract, sub contract, amendment contracts, contract document envelopes."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New Contract Record Page Layout

The Contract page layout must contain these two Visualforce pages: ContractActionBar displays the action buttons at the top of the contract and ContractDocumentNewDisplay displays the contract document management component. The default Contract record detail page includes these sections actions, contract documents, contract line items, approval history, replacement contract, sub contract, amendment contracts, contract document envelopes.

**Contract Record Detail Page**

![The default contract record detail page includes these sections: actions, contract documents, contract line items, approval history, replacement contract, sub contract, amendment contracts, contract document envelopes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record.jpg)

By default, the Contract record detail page includes the following sections:

- **Actions**—the standard and custom action buttons, as well as the ContractActionBar Visualforce page, which displays the available contract-specific action buttons
    
    ![This window displays the the standard and custom action buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_1.jpg)
- **Contract Documents**—the ContractDocumentNewDisplay Visualforce page, which displays the contract document records
    
    ![This window displays the contract document records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_2.jpg)
- **Contract Line Items** related list—the contract line items that appear on this contract
    
    ![This window displays the contract line items that appear on this contract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_3.jpg)
- **Approval History** related list—tracks where the contract is in the approval process
    
    ![This window displays where the contract is in the approval process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_4.jpg)
- **Replacement Contract** related list—tracks the replacement contracts that are linked to this contract
    
    ![This Replacement Contract section tracks the replacement contracts that are linked to this contract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_5.jpg)
- **Sub Contract** related list—tracks the contracts in a master contract
- **Amendment Contracts** related list—tracks the amendment contracts that are linked to this contract
- **Contract Document Envelopes** related list—the related document envelopes, which are collections of what has been sent and to whom it was sent
    
    ![The Contract Document Envelopes section displays the related document envelopes, which are collections of what has been sent and to whom it was sent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_6.jpg)

To create a new contract document page layout:

1. From Setup, in the **Quick Find** box, enter Contracts.
2. Click **Page Layouts**.
    
    ![The contract page layout allows you to create different page layouts to display contract data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_7.jpg)
3. Click **New**.
    
    The **Create New Page Layout** page opens. You can select a pre-existing page layout on which to base the new page layout. This procedure creates a completely new page layout.
    
    ![On the create new page layout you can select a pre-existing page layout on which to base the new page layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_8.jpg)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    To base your new layout on a pre-existing contract page layout, in the Page Layout editor, ensure that the ContractActionBar and ContractDocumentNewDisplay Visualforce pages are included on the page layout.
4. From the **Existing Page Layout** list, select **None**.
5. Enter a **Page Layout Name**.
6. Click **Save**.
7. In the palette, click **Visualforce Pages**.
    
    ![This window displays the Visual Pages button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_9.jpg)
8. Drag **ContractActionBar** from the palette to the area just under the Contract Detail buttons.
    
    ![Under the Contract Detail section, you can place the ContractActionBar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/add_the_visualforce_pages_1.jpg)
9. Drag a Section from the palette to the area just below the Contract Detail header information.
    
    ![Shows the contract detail section header where you can drag a section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_10.jpg)
    
    The **Section Properties** dialog box opens.
    
    ![The section properties has the the following fields, section name, display section header on, layout and ok and cancel button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/add_the_visualforce_pages_2.jpg)
10. Enter the following information:
    
    - **Section Name** is Contract Documents.
    - **Display Section Header on Detail Page** and **Edit Page**.
    - **Layout** is **1-Column**.
11. Click **OK**.
12. From the palette, drag **ContractDocumentNewDisplay** to the Contract Documents section you just created.
    
    ![Displays the Contract Details section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_contract_record_11.jpg)
13. Click the **Properties** icon ![Properties icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/add_the_visualforce_pages_3.jpg), located in the upper right corner of the section.
    
    The **Visualforce Page Properties** dialog box opens.
    
    ![The visualforce page properties has the following fields: width, height, show scrollbars, show label, and ok and cancel buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/add_the_visualforce_pages_4.jpg)
14. Enter the following information:
    
    - **Width (in pixels or %)** is 100%.
    - **Height (in pixels)** must be at least 500.
    - Select **Show scrollbars**.
15. Click **OK**.
16. Delete the **Contract Documents** related list.
    1. Scroll down to the **Contract Documents** related list.
    2. Click the **Remove Related List** icon ![Remove icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/add_the_visualforce_pages_5.jpg) located in the tab above the related list.
17. Edit any other sections. For more information, see the Salesforce Help for [Page Layouts](https://help.salesforce.com/apex/htviewhelpdoc?id=customize_layout.htm&amp;language=en_US).
18. Click **Save**.
19. Click **Yes**.