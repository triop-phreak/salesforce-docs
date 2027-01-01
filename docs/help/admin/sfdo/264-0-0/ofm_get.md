---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92758d01cd3ac0737bf4a15afebc1bf7203a915c20b023ef3bc5105515c02a89
title: Get Outbound Funds Module
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a8222c6d232a20b41921a8ac5f090bbd4741825d75481a2269febe34ef1942
description: Install Outbound Funds Module, complete the post-installation tasks, and update your package if needed.
products:
  - Nonprofit
release: "264"
---
# Get Outbound Funds Module

Install Outbound Funds Module, complete the post-installation tasks, and update your package if needed.

- **[Install Outbound Funds Module](https://help.salesforce.com/s/articleView?id=sfdo.ofm_install.htm&release=264.0.0&type=5)**  
    When you install Outbound Funds Module, you get a managed package that contains essential metadata and custom code. It's important to note that you can't modify the components, such as objects and fields. They're locked with limited edit access so that the managed package can be upgraded later.
- **[Post-Installation Tasks](https://help.salesforce.com/s/articleView?id=sfdo.ofm_post_installation_tasks_npsp.htm&release=264.0.0&type=5)**  
    Once Outbound Funds Module is installed, we recommend taking time to review the new metadata.
- **[Upgrade Outbound Funds Module](https://help.salesforce.com/s/articleView?id=sfdo.ofm_upgrade.htm&release=264.0.0&type=5)**  
    If you were an early adopter of Outbound Funds Module and are using a version prior to 1.15, the Funding Request object has a master-detail relationship to the Funding Program object. This relationship was updated in version 1.15 (released July 2019) to be a lookup relationship that allows for greater flexibility and scalability.