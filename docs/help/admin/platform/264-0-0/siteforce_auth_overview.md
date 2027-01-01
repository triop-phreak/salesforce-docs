---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b5d45e0b0f5185c3a2b962d4e757abfabe8c1ba9b5a04c073c4d0c1c824f11e
title: Site.com Authorization Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_auth_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16754bf8b142ce9d6ee12363391bec71455d1700d9d02a7ab3240a37deba585f
description: As part of your site design, you might want to control what content is public and private to your site visitors. New sites are initially set so that all site resources, such as folders and pages, are public. You can change the default setting from the Authorization view found under Site Configuration.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Site.com Authorization Overview

As part of your site design, you might want to control what content is public and private to your site visitors. New sites are initially set so that all site resources, such as folders and pages, are public. You can change the default setting from the Authorization view found under Site Configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The global site authorization options are:

- No Authorization (default)—All resources are public.
- Requires Authorization—All resources are private.
- Custom—All resources are public by default, but can be made private.

The No Authorization and Requires Authorization options let you quickly make your site either all public or all private. But, if you want to control access to individual pages, folders, and other resources, use the Custom option. Selecting Custom enables a **Requires Authorization** checkbox on the Actions menu ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png) for all resources throughout the site. You can define authorization at the site, folder, page, and individual resource level. As you mark items for authorization, a lock icon ![authorization lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_authlock.png) appears on them. After a resource, like a page, is marked as private, users who aren’t logged into Salesforce are asked to log in when they try to access it.

Resources can inherit their privacy setting from folders. For example, when a resource, such as a site folder, is marked for authorization, anything placed in that folder inherits the folder’s authorization setting and becomes private. If you drag that resource into a public folder, it becomes public again. But, if you explicitly mark a resource as private using the Actions menu, and then drag it into a public folder, it still remains private because the privacy setting at the resource level dominates.

When you use the Custom option, an authorization table appears in the Authorization view that lets you manage your private resources/items marked as private. You can remove authorization from a resource by either deleting it from the authorization table, or by deselecting the Requires Authorization box on the item itself.

- **[Setting Custom Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_custom.htm&release=264.0.0&type=5)**  
    When you select Custom authorization, you get a great deal of flexibility in controlling access to your site. Not only can you control who has access to top level resources, like folders and pages, but you can also set access at the individual resource level.
- **[Remove Site.com Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_delete.htm&release=264.0.0&type=5)**  
    You can remove authorization for a resource by either deleting it from the authorization table under Site Configuration, or by deselecting **Requires Authorization** from the Actions menu.

#### See Also

- [Setting Custom Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_custom.htm&release=264.0.0&type=5 "When you select Custom authorization, you get a great deal of flexibility in controlling access to your site. Not only can you control who has access to top level resources, like folders and pages, but you can also set access at the individual resource level.")
- [Remove Site.com Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_delete.htm&release=264.0.0&type=5 "You can remove authorization for a resource by either deleting it from the authorization table under Site Configuration, or by deselecting Requires Authorization from the Actions menu.")