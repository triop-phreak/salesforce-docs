---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a011ed188a5b6fb4c89547b5d00ecf7eba077e491d85248a1c38ca719af1bc
title: Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_import_vlocity_actions_for_contract_discounts_for_frame_agreements_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56246e772cfb0f1c559675615a669252390a4dbddb4c078d571b57fddb74b6a5
description: Import and activate the Vlocity actions you use for frame agreements using DP_CUSTOM_Frame_Contracts file..
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Import Vlocity Actions for Contract Discounts for Frame Agreements for CME Winter '23 and Later Releases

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