---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 050be25b70f3703ffb20a61691087167636172eb30fbd1e5076ab32beca3572d
title: Image Import for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_import_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_import_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5009dcb29044a613146878e09a1262b64f81ff112200b6df64823dcc6fcac57
description: Product images and attachments that customers see when visiting your store are typically linked to a Salesforce CMS workspace. Usually the images are stored on a host external to Salesforce. You can configure the external host as a trusted site for your org. If you don’t have a CMS workspace, create one before beginning the import.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Image Import for B2B Stores

Product images and attachments that customers see when visiting your store are typically linked to a Salesforce CMS workspace. Usually the images are stored on a host external to Salesforce. You can configure the external host as a trusted site for your org. If you don’t have a CMS workspace, create one before beginning the import.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important Importing product images replaces all existing images for that product. To keep existing images, include them in your import file.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When you create a store, the creation process creates a CMS workspace for the store and a public channel to the workspace. To use content in the store from another workspace, add the store's public channel to that workspace. See [Add a Channel to a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&type=5&language=en_US). The content from all workspaces assigned to the store's public channel is available to the store.

Stores based on the LWR platform created in orgs provisioned with Commerce in Summer '23 or later have a public channel to an enhanced CMS workspace. To allow those stores to also access media stored in a non-enhanced workspace, add the store's public channel to the non-enhanced workspace. You can upgrade a store built on a nonenhanced LWR site to use an enhanced LWR site to take advantage of enhanced CMS workspaces. See [Upgrade to Enhanced LWR Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_enhanced_upgrade.htm&language=en_US).

- **[Add Your External Image Host as a Trusted Site](https://help.salesforce.com/s/articleView?id=commerce.comm_add_host_for_images_as_trusted_site.htm&release=264.0.0&type=5)**  
    So that your B2B stores can access your product images, add the external host where those images are stored as a Trusted URL.
- **[Create a CMS Workspace to Import Images to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_cms_workspace.htm&release=264.0.0&type=5)**  
    When you use a CSV file to import images, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the import process.