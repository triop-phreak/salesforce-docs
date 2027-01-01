---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be00c99363d7320e4d3020b3f08e96bb4ab720f9d4313a9f30224871df37a4e0
title: Using Salesforce CMS for Product Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_cms_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_cms_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c444d248c27733ab1fa98713366fb1b122dd53eb0562379e600cad37855326c8
description: A Content Management System (CMS) workspace offers a secure environment to create, edit, organize, and manage digital content for your B2B Commerce stores. When you create a store, a CMS workspace for the store and a public channel from the store to that workspace are added. You can upload or import product media from a CMS workspace into your store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Using Salesforce CMS for Product Media

A Content Management System (CMS) workspace offers a secure environment to create, edit, organize, and manage digital content for your B2B Commerce stores. When you create a store, a CMS workspace for the store and a public channel from the store to that workspace are added. You can upload or import product media from a CMS workspace into your store.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A store can access content from all workspaces that include the store’s public channel. You can change the public channel assigned to the store. See [Assign a CMS Public Channel to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_cms_channel.htm&release=264.0.0&type=5 "When you create a store, a CMS workspace and a public channel to the workspace are added. If you have an LWR store built on an enhanced LWR site, you can change the public channel. A store can access content from all CMS workspaces that include the store’s public channel.").

To add the store’s public channel to a workspace, see [Add a Channel to a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&type=5&language=en_US).

When you use a CSV file to import images globally for all stores, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the global import process. See [Create a CMS Workspace to Import Images to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_cms_workspace.htm&release=264.0.0&type=5 "When you use a CSV file to import images, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the import process."). When you import to a store, you must use the default workspace for that store. You can’t specify that the import process use a different workspace.

- **[Assign a CMS Public Channel to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_cms_channel.htm&release=264.0.0&type=5)**  
    When you create a store, a CMS workspace and a public channel to the workspace are added. If you have an LWR store built on an enhanced LWR site, you can change the public channel. A store can access content from all CMS workspaces that include the store’s public channel.

#### See Also

- [CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_content_creation.htm&language=en_US)