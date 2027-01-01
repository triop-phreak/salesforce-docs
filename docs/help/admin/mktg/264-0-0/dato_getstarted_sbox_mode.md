---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f44ad9704921c2a35e01e69620da9b4d182b99b2011eeac956110c5fbed200
title: Sandbox Mode in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_sbox_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df6d8fe4dc39f39253f8e63ce05e4545160acbb4c8234334dbb3ccc16a5b2341
description: After enabling sandbox, the sandbox icon is available in the top right.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Sandbox Mode in Marketing Cloud Intelligence

After enabling sandbox, the sandbox icon is available in the top right.

![sandbox icon in menu bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_sbox_menubar.png)

When you’re in sandbox mode, the screen has a purple background so that you can easily distinguish between your production and sandbox environments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Only Power Users and Admins can access sandbox.

![Sandbox panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_sbox_panel.png)

Each entity that has been created, edited, or deleted in sandbox mode is marked with a purple triangle (1).

Click **Show Only Sandbox Entities** (2) to see only sandbox entities in your list.

Click **Show Deployment History** (3) to see the history of the entities deployed from sandbox to production.

The Sandbox Management Center (4) shows all your sandbox entities in one location.

You can revert changes (5) you made in sandbox mode.

Click **Deploy All** (6) to push all changes you made in sandbox mode to production.

- **[Manage Sandbox Entities in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_manage.htm&release=264.0.0&type=5)**  
    Because sandbox is shared at the workspace level, all admins have access to the same sandbox mode. However, you can choose to let users see only the sandbox entities that they created.
- **[Deploy or Revert Actions in Sandbox Mode in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_deploy.htm&release=264.0.0&type=5)**  
    In sandbox mode you can deploy or revert changes.
- **[Resolve Dependencies in the Marketing Cloud Intelligence Sandbox](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_resolve.htm&release=264.0.0&type=5)**  
    Sometimes an entity is dependent on another entity. For example, if you create a calculated measurement in sandbox that is based on another calculated measurement also created in sandbox, the first measurement is dependent on the second to work correctly.
- **[View Deployment History in the Marketing Cloud Intelligence Sandbox](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_history.htm&release=264.0.0&type=5)**  
    All your deployment activity is logged and can be viewed in the Sandbox Deployment History dialog.