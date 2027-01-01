---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9120cf51da9d9bd499986c1aed382264a83e7df4034600f62f323fe1b6a970a
title: Delete a User in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_manage_owner.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_manage_owner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee8937c633a1618d92baf0585abac915b09d53eb5d2461c2acb2e2fd3fc5679a
description: When a user creates an entity, that user is the entity owner. If an entity owner is deleted, the entities created by that user become unowned. Some entities, such as actions, report schedulers, and data streams with specific retrieval settings, require an owner to function properly. When a user is being deleted, Marketing Cloud Intelligence checks whether the user owns entities that require an owner. You can then assign the entity to a new owner to keep the entities functioning properly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Delete a User in Marketing Cloud Intelligence

When a user creates an entity, that user is the entity owner. If an entity owner is deleted, the entities created by that user become unowned. Some entities, such as actions, report schedulers, and data streams with specific retrieval settings, require an owner to function properly. When a user is being deleted, Marketing Cloud Intelligence checks whether the user owns entities that require an owner. You can then assign the entity to a new owner to keep the entities functioning properly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d86036e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">To manage entity owners </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">To own actions or data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">To own report schedulers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86036e38 ">Power User or Admin</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar click the dropdown arrow and then **Manage Users**.
2. Select the user, and click **Delete**.
3. If the user owns entities that can’t function properly without an owner, click **Assign New Owner**.
4. Select a new owner.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - If you don’t want to delete a user you can disable a user. Disabled users can’t take any actions, but the entities still function properly. Disabled users are counted in the number of permitted users in the account.
    - You can assign each entity a different owner. When selecting a new owner for an entity the list of users will only include eligible owners.
5. Click **Next**, then **Done**.