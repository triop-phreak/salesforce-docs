---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec81cac30a218f28dc6bad00943653f89c44ea3779fd62667a33b5d9d9724b2a
title: Assign Resource Profiles to On-Demand Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_sandbox_w8978426_ods_resource_prof_mjb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_sandbox_w8978426_ods_resource_prof_mjb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f10558d971b6592885b70f56e5ba1d2f296c6a47ef26df133f37b2c54656d07
description: When your create a new On-Demand Sandboxes, you can assign one of three discrete resource profiles to define sandbox disk, CPU, and memory allocation. Sandbox resources are expensive, so it's important to use them wisely. Resources profiles enable customers to create the right size sandbox for their specific needs. In addition, resource profiles enable developers to more easily maintain sandbox content, ensuring configuration is aligned with the production environment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Resource Profiles to On-Demand Sandboxes

When your create a new On-Demand Sandboxes, you can assign one of three discrete resource profiles to define sandbox disk, CPU, and memory allocation. Sandbox resources are expensive, so it's important to use them wisely. Resources profiles enable customers to create the right size sandbox for their specific needs. In addition, resource profiles enable developers to more easily maintain sandbox content, ensuring configuration is aligned with the production environment.

**How:** You can assign one of three discrete profiles to each on-demand sandbox. This table describes the settings for each resource profile:

    
| Resource Profile | CPU & Memory Units | Storage | Running Cost (Credits/Minute) | Stopped Cost (Credits/Minute) |
| --- | --- | --- | --- | --- |
| medium (Default) | 1 | 10 GB | 1 | 0.3 |
| large | 2 | 20 GB | 2 | 0.3 |
| xlarge | 4 | 50 GB | 4 | 0.3 |

For instructions on how to assign a resource profile to an On-Demand Sandbox, go to [Assign Profiles to Define Sandbox Resources](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-manage-sb.html).