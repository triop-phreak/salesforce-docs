---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc6debd3172bd1c2d91b49e2977b637aa906a26f5403e984678ac761f01c1d22
title: Strengthen CMS Access Controls with Automated Expiration and a New Support Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_cms_access_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_cms_access_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1258985e7337d059cfdf1f15e4979215a07e520a605245e4882812bcb7c8650
description: Reduce security risk and manual cleanup with new access controls for CMS users. Set expiration periods to automatically revoke CMS access after a set time, instead of manually tracking and deleting temporary accounts. This same update also adds a view-only CMS support role, giving your team a safer way to troubleshoot issues without granting full access.
products:
  - Cross Cloud
release: "264"
---
# Strengthen CMS Access Controls with Automated Expiration and a New Support Role

Reduce security risk and manual cleanup with new access controls for CMS users. Set expiration periods to automatically revoke CMS access after a set time, instead of manually tracking and deleting temporary accounts. This same update also adds a view-only CMS support role, giving your team a safer way to troubleshoot issues without granting full access.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Advanced | CMS User Management | Users**. Edit a user and configure the **Login Access Expiry** field.

![Login Access Expiry field for a CMS user in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_cms_access_expiration.png)

#### See Also

- [_Salesforce Help:_ Add a Point of Sale CMS User (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_create_cms_users.htm&language=en_US)
- [_Salesforce Help:_ Point of Sale CMS Roles (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configure_cms_roles.htm&language=en_US)