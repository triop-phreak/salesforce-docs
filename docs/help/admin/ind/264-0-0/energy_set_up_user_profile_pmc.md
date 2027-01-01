---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23e79becdffaf22d62dcb00aa57dcd2c5b3e9e30ea5ea95e786b08bc0a018bee
title: Set Up Program Manager User Profile and User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_user_profile_pmc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_user_profile_pmc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859e3b238fc2a5a22fc3e5ab839134293af86da7d087a844254454922df40785
description: Create a Program Manager user and add the permission sets that allow the program manager to use Program Management Console features. You can assign more permission sets to the program manager or clone the user based on your implementation.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Program Manager User Profile and User

Create a Program Manager user and add the permission sets that allow the program manager to use Program Management Console features. You can assign more permission sets to the program manager or clone the user based on your implementation.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. From the Profiles list, click **Standard User**.
3. In the Standard User profile page, click **Clone**.
4. In Profile Name, enter Program Manager Standard User Profile, then save your changes.
5. Create a Program Manager user.
    1. From Setup, in the Quick Find box, enter User, and then select **Users**.
    2. Click **New User**.
    3. In the New User page, enter the details for the program manager.
    4. In **Profile**, select **Program Manager Standard User Profile**.
    5. Save your changes.
6. Assign permission sets to the Program Manager user.
    1. Open the newly created Program Manager user.
    2. In Permission Set Assignments, click **Edit Assignments**.
    3. Add these permission sets from the Available Permission Sets to the Enabled Permission Sets column:
        
        - EAndU Cloud Program Access
        - EAndU Cloud Usage Impact Access
        - Product Catalog Management Designer
        - Product Catalog Management Viewer
        - Program and Benefit Management Access
        - Rule Engine Runtime
        - Outcome Management
        - Omnistudio User
        - Action Plans
    4. Save your changes.