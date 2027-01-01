---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cafff2382beb3db7938056ed45683f5f9388fbcfc042e0f0c686d3c299f6987
title: Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9930588d96b29fa5c37b434bd128dd95877626cdaa168247f54ab61db6ffc28d
description: Import and activate the Vlocity actions you use for frame agreements using DP_CUSTOM_Frame_Contracts file..
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Spring '22

Import and activate the Vlocity actions you use for frame agreements using **DP\_CUSTOM\_Frame\_Contracts** file..

1. From Setup, in the Quick Find box, enter Static.
2. Click **Static Resources**.
3. Click the letter **D**.
4. Click **DP\_CUSTOM\_Frame\_Contracts** file.
5. On the Static Resource Detail page, right-click **View file** and select **Save Link As...**.
6. Save the file using the JSON format.
7. Using the App launcher, open the Omnistudio app and the Omniscripts page.
8. Click the **Import** button to browse to the location of the saved DP\_Custom\_Frame\_Contracts.json file and click **Open**.
9. Click **Next** twice.
10. If you see Import errors, click **Ignore This Error**.
11. Click **Activate Now**.
12. Review the files and click **Next** to activate the files.
13. Click **Done**.
14. Using the App launcher, open **Vlocity Actions** and verify that the following actions appear in the list:
    
    - Activate Frame Agreement - Oppty
    - Activate Frame Agreement - Order
    - Activate Frame Agreement - Quote
    - Amend Frame Agreement - Oppty
    - Amend Frame Agreement - Order
    - Amend Frame Agreement - Quote
    - Create Frame Agreement - Oppty
    - Create Frame Agreement - Order
    - Create Frame Agreement - Quote
    - Create Frame Amendment - Oppty
    - Create Frame Amendment - Order
    - Create Frame Amendment - Quote
    - Update Frame Agreement - Oppty
    - Update Frame Agreement - Order
    - Update Frame Agreement - Quote
    - Update Frame Amendment - Oppty
    - Update Frame Amendment - Order
    - Update Frame Amendment - Quote
15. Using the App launcher, open **Interface Implementations** and verify the following interfaces appear in the list:
    
    - ActivateFrameContractInterface
    - CloneAdditionalObjects
    - DiscountSelector
16. If you don't see an interface, use the App launcher and open **Vlocity CMT Administration**.
17. Under Admin Console, click **Maintenance Jobs**.
18. Find the Interface Implementation Maintenance (Merge) job and click **Start**.
19. Click **OK**.