---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fb879135cdc08c1d5f3a20719177449698f0d011857262d5ca33a8c564c69d6
title: Shared Content Edit Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_edit_permissons.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_edit_permissons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd9711a0660665532a43fbeb637b708a14b6591ca024afa5cb8050692bc51e7
description: While Marketing Cloud Engagement Content Builder business units that create content can take all actions on content, business units that receive shared content can only take these actions based on their edit permissions. Review the different Content Builder edit permissions.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Shared Content Edit Permissions

While Marketing Cloud Engagement Content Builder business units that create content can take all actions on content, business units that receive shared content can only take these actions based on their edit permissions. Review the different Content Builder edit permissions.

        
|   | Edit | Properties | Send | Preview and Test | Duplicate | Delete | Move | Share |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| View and Send | No, read-only | Yes, but read-only | Yes | Yes | Yes | No | No | No |
| Edit Locally - Locally shared email | No, read-only | Yes, but read-only | Yes | Yes | Yes | No | No | No |
| Local Edit | Yes | Yes, cannot edit Location | Yes | Yes | Yes | Yes | Yes | No |
| Edit Globally | Yes | Yes, cannot edit Location or Sharing | Yes | Yes | Yes | No | No | No |

    
|   | Inbox Preview | Validate | Content Detective | Save as Template |
| --- | --- | --- | --- | --- |
| View and Send | Yes | Yes | Yes | Yes |
| Edit Locally - Locally shared email | Yes | Yes | Yes | Yes |
| Local Edit | Yes | Yes | Yes | Yes |
| Edit Globally | Yes | Yes | Yes | Yes |