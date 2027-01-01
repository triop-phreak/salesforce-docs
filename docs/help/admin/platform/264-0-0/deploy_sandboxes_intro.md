---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f31e7bd392ba078527ff90796399c7ec1f556af75181f1a66eeb8f8bae9d4826
title: When to Use a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/deploy_sandboxes_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ca58a640a0ea66bdbb8fb80724df96ff9f3f9b26077f6fa591e3b0a88c6197e
description: Sandboxes create copies of your Salesforce org in separate environments. Use them for development, testing, and training, without compromising the data and applications in your production org.
products:
  - Salesforce Platform
release: "264"
---
# When to Use a Sandbox

Sandboxes create copies of your Salesforce org in separate environments. Use them for development, testing, and training, without compromising the data and applications in your production org.

Salesforce offers sandboxes and a set of deployment tools, so you can:

- Isolate customization and development work from your production environment until you’re ready to deploy changes.
- Test changes against copies of your production data and users.
- Provide a training environment.
- Coordinate individual changes into one deployment to production.

Whether you’re an administrator adding features to an organization, a solo developer writing code, or a team of developers working to enhance your organization, you should work with the right tools in the right environment to build and deploy change successfully to your production organization.

- **[Sandbox Types and Templates](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&release=264.0.0&type=5)**  
    Sandboxes are isolated from your production org, so operations that you perform in your sandboxes don’t affect your production org.
- **[Sandbox Licenses and Storage Limits by Type](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_environments.htm&release=264.0.0&type=5)**  
    A sandbox is a copy of your organization in a separate environment that you can use for a variety of purposes, such as testing and training. Sandboxes are completely isolated from your Salesforce production organization. The operations you perform in your sandboxes don’t affect your Salesforce production organization. You can create different sandbox environments for your org, depending on your needs for storage, copy configuration, and frequency of refresh.

#### See Also

- [Sandbox Types and Templates](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&release=264.0.0&type=5 "Sandboxes are isolated from your production org, so operations that you perform in your sandboxes don’t affect your production org.")
- [Deploy Your Changes](https://help.salesforce.com/s/articleView?id=platform.deploy_overview.htm&release=264.0.0&type=5 "Migrate metadata changes between Salesforce orgs by using the deployment tools available in Setup.")
- [Choose Your Tools for Developing and Deploying Changes](https://help.salesforce.com/s/articleView?id=platform.code_tools_ant.htm&release=264.0.0&type=5 "Whether you’re an admin using point-and-click tools or a developer writing code, you can pick the right tool, work in a sandbox, and deploy complete changes to a production org. You can customize and code changes for your org in a sandbox using one, or more, of the tools provided by Salesforce.")