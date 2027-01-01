---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c79e9c321cd7d1fa2549e10b62c90179b331dc861e5c50ead7f2d2dd69c4d10
title: Optimize Sandbox Resources Dynamically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_optimize_sandbox_resources_dynamically.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_optimize_sandbox_resources_dynamically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e356199b404082027e8afc363c5fc17b3b9fa83e61b42a2f4644d5346f1e799
description: Enhance your development environment by dynamically adjusting sandbox resource profiles. To manage performance and costs effectively, switch between medium, large, and xlarge profiles as needed. Automatic restarts and status checks ensure seamless transitions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Optimize Sandbox Resources Dynamically

Enhance your development environment by dynamically adjusting sandbox resource profiles. To manage performance and costs effectively, switch between medium, large, and xlarge profiles as needed. Automatic restarts and status checks ensure seamless transitions.

**How:** How: To adjust your sandbox’s resource profile, use the patch API to update the `resourceProfile` to one of the available values listed at [Use the Sandbox API to Manage On-Demand Sandboxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-manage-sb.html). Note that higher profiles incur higher credit costs. During the update process, the sandbox will restart. You can check the sandbox status using the GET API.