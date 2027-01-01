---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f766946d4b4f24a7309a53cfa0a30d3f9c953e7c59b935a34594bf4874a63d
title: Share and Change Ownership of Engagement Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/share_and_change_ownership_of_engagement_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.share_and_change_ownership_of_engagement_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3908672ee32e6762d67c03ee83ae06ad8b3ce4c977683829404c6aa8c3e4c4
description: If an engagement interaction you are attending to is better handled by another CSR or CCA, change ownership of the engagement interaction. If you need inputs on an engagement interaction from another CSR or CCA, share the engagement interaction.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Share and Change Ownership of Engagement Interactions

If an engagement interaction you are attending to is better handled by another CSR or CCA, change ownership of the engagement interaction. If you need inputs on an engagement interaction from another CSR or CCA, share the engagement interaction.

If your admin has set up role-based access for engagement interactions, then people you report to will enjoy the same level of access to an engagement interaction as you. If your admin has set up a queue for engagement interactions, then all engagement interactions are by default owned by the queue. You can change ownership of an engagement interaction belonging to the queue to yourself.

1. To share an engagement interaction:
    1. Click the drop-down arrow to access the Quick Action menu for an engagement interaction record.
    2. Click **Sharing**.
    3. If you want to share the record with another user, enter the user’s name in the Search field.
    4. If you want to share the record with a public group, role, or role and subordinates, select **Public Group**, **Role**, or **Role and Subordinates** using the dropdown menu and then enter a name in the Search field.
    5. Select the engagement interaction access level.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
        
        Note If your admin has set Public Read Only access for the org, then you will see an error message upon selecting Read Only.
    6. Click **Save**.
2. To change the ownership of an engagement interaction record:
    1. Click the drop-down arrow to access the Quick Action menu for an engagement interaction record.
    2. Click **Change Owner**.
    3. If you want to change the owner to another user, enter the user’s name in the Search field.
    4. If you want to change the owner to a queue, select **Queues** using the dropdown menu and search.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
        
        Note You can change the owner to a queue only if your admin has enabled queues.
    5. To notify the user or the queue, select **Send notification email**.
    6. Click **Submit**.