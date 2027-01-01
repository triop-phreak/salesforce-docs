---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d95e1b669c417d1c5d553988f3d30896a6b7b7cdb1887dcf037925f042a5d759
title: B2C Commerce On-Demand Sandboxes 1.1.3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_sandboxes_rn_1_1_3_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_sandboxes_rn_1_1_3_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e28bba932a2b5222cd9266d5ee7d1bcb5fea587b9e70bfd7f009160854b9aaa1
description: The B2C Commerce On-Demand Sandboxes 1.1.3 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce On-Demand Sandboxes 1.1.3

The B2C Commerce On-Demand Sandboxes 1.1.3 release.

- **[Create an Operation Scheduler for On-Demand Sandboxes](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_sandbox_w8977816_ods_op_schlr_mjb.htm&release=264.0.0&type=5)**  
    Administrators can now use the Operation Scheduler to start and stop sandboxes in realms that have their `autoScheduled` parameter set to true. Previously, they stopped each sandbox manually. Sandboxes that are running consume more uptime credits than when they’re stopped.
- **[Assign Resource Profiles to On-Demand Sandboxes](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_sandbox_w8978426_ods_resource_prof_mjb.htm&release=264.0.0&type=5)**  
    When your create a new On-Demand Sandboxes, you can assign one of three discrete resource profiles to define sandbox disk, CPU, and memory allocation. Sandbox resources are expensive, so it's important to use them wisely. Resources profiles enable customers to create the right size sandbox for their specific needs. In addition, resource profiles enable developers to more easily maintain sandbox content, ensuring configuration is aligned with the production environment.