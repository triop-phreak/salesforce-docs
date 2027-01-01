---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7df105297ca701db7c0121a62015f07c42caa54aff89b472c154f55275bfe91c
title: Set Up Short Cycle Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_staticresources_set_up_target_org_for_short_cycle_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_staticresources_set_up_target_org_for_short_cycle_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185e2d8ba53fc2de7eeee61822bb8c38c7c85b52862abff8d42ebd746627b1c2
description: "Setting up Energy & Utilities: Short Cycle Work requires that you configure your Salesforce org, download and deploy components, and configure permissions."
products:
  - Energy and Utilities
release: "264"
---
# Set Up Short Cycle Work

Setting up Energy & Utilities: Short Cycle Work requires that you configure your Salesforce org, download and deploy components, and configure permissions.

1. To use Salesforce Field Service, you must have a Salesforce Field Service license configured and provisioned in your org. Enable Field Service and install the Field Service package in your target org. See [Enable Field Service](https://help.salesforce.com/s/articleView?id=service.fs_enable.htm&type=5&language=en_US) and [Install the Field Service Managed Package](https://help.salesforce.com/s/articleView?id=service.pfs_install.htm&type=5&language=en_US).
2. Set up the stages in the Field Service Appointment Life Cycle in your target org. See [Customize the Field Service Appointment Life Cycle](https://help.salesforce.com/s/articleView?id=service.pfs_lifecycle.htm&type=5&language=en_US).
3. Set up the Field Service Mobile App. See [Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_overview.htm&type=5&language=en_US).

- **[Grant Object Field Access for Short Cycle Work](https://help.salesforce.com/s/articleView?id=ind.energy_grant_object_field_access.htm&release=264.0.0&type=5)**  
    Grant the system administrator access to the Active field in the Attribute Definition object, and the Use enhanced scheduling and optimization field in the Service Territory object.