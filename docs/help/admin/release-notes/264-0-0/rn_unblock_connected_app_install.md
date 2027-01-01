---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf27911f0e49929e595453b6d72733568c15c9beb21d9d9f01e0e65aaedb8368
title: Unblock Connected App OAuth Installations in Pre-2018 Developer Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_unblock_connected_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_unblock_connected_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b9ce2d5c14271cefda6d5921aca1c1f8ca356d3ce02cff6959b85e4a629514b
description: Your users can now install connected apps in Developer edition orgs created before 2018 by using the OAuth flow. The system automatically adds the Approve Uninstalled Connected Apps user permission to the org, which you then assign to users, to enable the installation. Previously, the OAuth flow blocked this installation in these legacy orgs.
products:
  - Cross Cloud
release: "264"
---
# Unblock Connected App OAuth Installations in Pre-2018 Developer Orgs

Your users can now install connected apps in Developer edition orgs created before 2018 by using the OAuth flow. The system automatically adds the Approve Uninstalled Connected Apps user permission to the org, which you then assign to users, to enable the installation. Previously, the OAuth flow blocked this installation in these legacy orgs.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Developer editions.

**How:** To install connected apps in pre-2018 Developer Edition orgs via OAuth, your users need the Approve Uninstalled Connected Apps user permission. This permission is added to the org automatically, but you must assign it to the appropriate users, profiles, or permission sets.