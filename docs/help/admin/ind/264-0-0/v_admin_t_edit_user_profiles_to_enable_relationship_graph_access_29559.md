---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e9b30f4fcb32b582c2644e9e49239ee5e4fafd56851207b64db06b74332b779
title: Edit User Profiles to Enable Relationship Graph Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_edit_user_profiles_to_enable_relationship_graph_access_29559.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_edit_user_profiles_to_enable_relationship_graph_access_29559.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21a3bde8fe9cb3a7959f01d6e914cbb95e5e155b8283180b9ef718a2d1f2f791
description: Salesforce enforces user profile restrictions for Apex classes that Aura and Lightning Web Components use. To access Relationship Graphs, users must have permission in their profiles or permission sets to access the APIGraphV1Controller and RelationshipGraphController Apex classes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Edit User Profiles to Enable Relationship Graph Access

Salesforce enforces user profile restrictions for Apex classes that Aura and Lightning Web Components use. To access Relationship Graphs, users must have permission in their profiles or permission sets to access the APIGraphV1Controller and RelationshipGraphController Apex classes.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** field, enter profiles, then click **Profiles**.
3. Click the name of a profile for Relationship Graph users.
4. On the profile page, click the **Enabled Apex Class Access** link.
5. Click **Edit**.
6. From the Available Apex Classes list, select the APIGraphV1Controller class.
7. To move the class to the Enabled Apex Classes list, click the **Add** button.
8. From the Available Apex Classes list, select the RelationshipGraphController class.
9. To move the class to the Enabled Apex Classes list, click the **Add** button.
10. Click **Save**.
11. Repeat steps 3 through 10 for each profile for Relationship Graph users.