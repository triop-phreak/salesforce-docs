---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee1200f9020c669d7151253d4403dc01f0b2055ae5594282a6bc858b0d6bb9ae
title: Deploy Sample Permission Sets and Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47cf5367e6ff9ebb28733d816a930fd265e1baf9df7266df71696571afe786c0
description: You can optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access for your cloud. You can use permission set groups with both types of CME licenses - managed package licenses and permission set licenses.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Deploy Sample Permission Sets and Permission Set Groups

You can optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access for your cloud. You can use permission set groups with both types of CME licenses - managed package licenses and permission set licenses.

**Before You Begin**

Download the sample permission sets and permission set groups package from Salesforce Industries Process Library for your cloud:

- [Communications](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/samplepermissionsets.zip)
- [Media & Entertainment](https://github.com/salesforce-industries-process-library/media-cloud)
- [Energy & Utilities](https://github.com/salesforce-industries-process-library/energy-utilities-cloud-sample-permissions)
- [Industries Order Management](https://github.com/salesforce-industries-process-library/communications-cloud)

The permission sets provided in the managed package only control access to features, They don't include CRUD access to entities, access to Apex classes, Visualforce pages, and so on. To provide guidance on customizing access for various use cases, use the sample permission sets and permission set groups. Note that these are provided for guidance and we strongly recommend that you customize and test them to ensure they meet the needs of your organization.

If you are using IDX Workbench, these instructions help you with deployment. However, the deployment steps may vary depending on the deployment tool you are using.

1. Log in to your destination org where you want to deploy the permission sets and permission set groups.
2. Select and deploy the sample permission sets and permission set groups package for your cloud. You can find this package in the Salesforce Industries Process Library.
3. After the deployment, expand any of the nodes to identify errors, if any and fix them. You can then check your destination org to confirm that the deployment was successful.

The sample permission sets and permission set groups are available in your org.