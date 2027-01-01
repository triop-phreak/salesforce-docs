---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ebeab9f54af8f27a557a4564aa6b08136c0524a7b7d06c8f11b0048216175e9
title: Deploy Using Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_tools_deploy_using_devops_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_tools_deploy_using_devops_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec7cf9234e95ca99c9e4c3b9694253b50c91b30e95020874ffe0bc11d4bec1ac
description: Manage changes and releases collaboratively with Lifecycle Center, a tool designed for both low-code admins and pro-code developers. Lifecycle Center ensures a single source of truth and provides governed, version-controlled deployments by connecting your development environments (sandboxes, scratch orgs) to a source control repository.
products:
  - Salesforce Platform
release: "264"
---
# Deploy Using Lifecycle Center

Manage changes and releases collaboratively with Lifecycle Center, a tool designed for both low-code admins and pro-code developers. Lifecycle Center ensures a single source of truth and provides governed, version-controlled deployments by connecting your development environments (sandboxes, scratch orgs) to a source control repository.

Lifecycle Center tracks changes in work items and moves them through a configurable pipeline. Each pipeline stage includes a branch and a target org. Promoting work items between stages deploys your changes to the target org. Use Lifecycle Center to manage releases with built-in approval and visibility, especially when multiple teams share the environments and release paths.

With Lifecycle Center, you can:

- Track changes in work items.
- Commit changes, including metadata and configuration data, from your org using DX Inspector.
- Create change requests for peer review.
- Promote work items through pipeline stages.
- Resolve merge conflicts or deployment failures using Lifecycle Center Model Context Protocol (MCP) tools.

For smaller, specific deployments of metadata and configuration data that don't require a full pipeline, use the metadata and data deployment feature from DX Inspector. See [Metadata and Data Deployment](https://help.salesforce.com/s/articleView?id=platform.metadata_and_data_deployment.htm&language=en_US)

Interested in learning more? See [Next Generation DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&language=en_US) and [Application Lifecycle Management Journey with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_alm_journey.htm&language=en_US).

#### See Also

- [Set Up DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&language=en_US)
- [Deploy Metadata and Data from DX Inspector](https://help.salesforce.com/s/articleView?id=platform.devops_testing_improve_release_quality_with_devops_testing.htm&language=en_US)