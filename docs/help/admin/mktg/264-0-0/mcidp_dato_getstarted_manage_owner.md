---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6047c05afcf1abb2c108359c84c8bb9f16b1cf94ab412d36483fa3a9813de70d
title: Delete a User in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_manage_owner.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_manage_owner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b31f0ac5e010fb4999e36aa049cc0278f927d13413a526cf0b3b4bd91f259bd
description: When a user creates an entity, that user is the entity owner. If an entity owner is deleted, the entities created by that user become unowned. Some entities, such as actions, report schedulers, and data streams with specific retrieval settings, require an owner to function properly. When a user is being deleted, Marketing Cloud Intelligence Data Pipelines checks whether the user owns entities that require an owner. You can then assign the entity to a new owner to keep the entities functioning properly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Delete a User in MDP

When a user creates an entity, that user is the entity owner. If an entity owner is deleted, the entities created by that user become unowned. Some entities, such as actions, report schedulers, and data streams with specific retrieval settings, require an owner to function properly. When a user is being deleted, Marketing Cloud Intelligence Data Pipelines checks whether the user owns entities that require an owner. You can then assign the entity to a new owner to keep the entities functioning properly.

1. To the right of the navigation bar click the dropdown arrow and then **Manage Users**.
2. Select the user, and click **Delete**.
3. If the user owns entities that can’t function properly without an owner, click **Assign New Owner**.
4. Select a new owner.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note
    
    - If you don’t want to delete a user you can disable a user. Disabled users can’t take any actions, but the entities still function properly. Disabled users are counted in the number of permitted users in the account.
    - You can assign each entity a different owner. When selecting a new owner for an entity the list of users will only include eligible owners.
5. Click **Next**, then **Done**.