---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938a95d82c136d88ac04663efea3d01ac47e7c080a87bea7d7d72bfcc907fbe7
title: Create Program Manager Role for Clean Energy Program Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_program_manager_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_program_manager_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f649454511d25cc13ee9e78dcbd0f2f9d10b955e4ef43960361d7766cb5f5d7c
description: Create a program manager role and assign the role to users who manage programs and need to create contractor users.
products:
  - Energy and Utilities
release: "264"
---
# Create Program Manager Role for Clean Energy Program Management

Create a program manager role and assign the role to users who manage programs and need to create contractor users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note When you create and assign roles in Salesforce, access to records changes as well. Ask your system administrator or implementation partner for advice about this change, as there may be security model considerations to reconcile.

1. From Setup, in the Quick Find box, enter Roles, and then select **Roles**.
2. Click **Set Up Roles**.
3. To create a role that reports to Admin, under the Admin role, click Add Role.
4. In Label, enter Program Manager, and in Role Name, enter Program\_Manager, and then save your changes.
5. From Setup, in the Quick Find box, enter Users, and then select **Users**.
6. Select your username.
7. Click Role, and assign the newly created **Program\_Manager** role.
8. In the Permission Set Assignments section, click **Edit**.
9. Assign these permission sets:
    
    - Program and Benefit Management Access
    - EAndU Cloud Program Access
    - OmniStudio Admin
10. Save your changes.