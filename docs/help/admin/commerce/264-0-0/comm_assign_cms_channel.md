---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92c0c041dfe7759bc548333421e29101f4b405f71c5f078a86a3c19b10e8a9d7
title: Assign a CMS Public Channel to a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_assign_cms_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_assign_cms_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 447bba9118d11212942357c0173119ad3452285763a91cfc5ec47d17845ec964
description: When you create a store, a CMS workspace and a public channel to the workspace are added. If you have an LWR store built on an enhanced LWR site, you can change the public channel. A store can access content from all CMS workspaces that include the store’s public channel.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Assign a CMS Public Channel to a Commerce Store

When you create a store, a CMS workspace and a public channel to the workspace are added. If you have an LWR store built on an enhanced LWR site, you can change the public channel. A store can access content from all CMS workspaces that include the store’s public channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note You can upgrade a store built on a nonenhanced LWR site to use an enhanced LWR site to take advantage of enhanced CMS workspaces. See [Upgrade to Enhanced LWR Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_enhanced_upgrade.htm&type=5&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Under CMS Public Channel, select an enhanced CMS public channel for the store.
4. Click **Save**.

Stores based on the LWR platform created in orgs provisioned with Commerce in Summer ’23 or later have a public channel to an enhanced CMS workspace. To allow those stores to also access media stored in a non-enhanced workspace, add the store's public channel to the non-enhanced workspace. See [Add or Remove a Channel to a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&type=5&language=en_US) and [Assign a CMS Public Channel to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_cms_channel.htm&type=5&language=en_US).

#### See Also

- [Using Salesforce CMS for Product Media](https://help.salesforce.com/s/articleView?id=commerce.comm_cms_workspace.htm&release=264.0.0&type=5 "A Content Management System (CMS) workspace offers a secure environment to create, edit, organize, and manage digital content for your B2B Commerce stores. When you create a store, a CMS workspace for the store and a public channel from the store to that workspace are added. You can upload or import product media from a CMS workspace into your store.")