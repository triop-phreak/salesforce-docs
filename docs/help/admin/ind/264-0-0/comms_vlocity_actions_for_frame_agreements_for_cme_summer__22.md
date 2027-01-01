---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2688e6bab269a58b38b8f6ff94c2e8fe8dc97b7fda161e9d14e78e09aec8735b
title: Vlocity Actions for Frame Agreements for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_vlocity_actions_for_frame_agreements_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_actions_for_frame_agreements_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4510b66acd727e941556c02eb2c6948bd11ca7f3be5921aaa648389312656204
description: Install and activate the Vlocity actions used for frame agreements using DP_CUSTOM_Frame_Contracts file.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Actions for Frame Agreements for CME Summer '22

Install and activate the Vlocity actions used for frame agreements using DP\_CUSTOM\_Frame\_Contracts file.

1. From Setup, in the Quick Find box, enter Static.
2. Click **Static Resources**.
3. Click the letter **D**.
4. Click **DP\_CUSTOM\_Frame\_Contracts** file.
5. On the Static Resource Detail page, right-click **View File** and click **Save Link As..**.
6. Save the file using the JSON format and download it.
7. Using the App Launcher, open **Omniscripts**.
8. Click **Import**.
9. Browse to the location of the saved DP\_CUSTOM\_Frame\_Contracts.json file and click **Open**.
10. Click **Next**.
11. Select all the items for importing.
12. Review the files and click **Next** again to import the files.
13. If you see Import errors, click **Ignore This Error**.
14. Click **Activate Now**.
15. Review the files and click **Next** to activate the files.
16. Click **Done**.
17. Using the App launcher, open **Vlocity Actions** and verify that the following actions appear in the list:
    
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
18. Using the App launcher, open **Interface Implementations** and verify the following interfaces appear in the list:
    
    - ActivateFrameContractInterface
    - CloneAdditionalObjects
    - DiscountSelector
19. If you don't see an interface, use the App launcher and open **Vlocity CMT Administration**.
20. Using the App Launcher, open **Vlocity CMT Administration**. Click **Maintenance Jobs**.
21. Find the **Interface Implementation Maintenance (Merge)** and click **Start**.
22. Click **OK**.