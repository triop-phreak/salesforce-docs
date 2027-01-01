---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69e3c9139c611c7b42a695b20185faa2e300649abc24747b99c2748f45973a08
title: Enable the Project Record Type for Specific User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_the_project_record_type_for_specific_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_project_record_type_for_specific_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8080ae290e74829f3e6200c385ad638550abeb39748d1713154eb6ba14733a1
description: You must enable the Work Set record type for specific profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable the Project Record Type for Specific User Profiles

You must enable the Work Set record type for specific profiles.

1. From Setup, enter Profiles in the Quick Find box, and open **Profiles**.
2. Click the name of a profile to assign the Project record type to, such as System Administrator.
3. In the Custom Record Type Settings section of the profile details page, click **Edit** under Projects.
    
    ![The Edit link for Projects in the Custom Record Type Settings section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_projects_setup_custom_record.png)
4. Select **Work Set** in the **Available Record Types** list and add it to the **Selected Record Types** list.
    
    ![The Record Type Settings Edit page with Work Set in the Selected Record Types list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_projects_setup_add_record_type.png)
5. Click **Save**.
6. Repeat steps 3 - 5 for other profiles.