---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 576837ecdafcc3637d1dd5b680b5a7e27364092ecdea5c8f2fd2c8dbe5dc374c
title: Deployment of Extended Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_deployment_of_extended_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_deployment_of_extended_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b184906e03373e7dd259b6557609497010ad633f5eb6840830455b4688fcc5f0
description: Here are the scenarios where the deployment of extended context definitions aren’t supported.
products:
  - Revenue Cloud
release: "264"
---
# Deployment of Extended Context Definitions

Here are the scenarios where the deployment of extended context definitions aren’t supported.

- Deployment of context definitions from the current Winter ’27 release org to an older version such as Summer ’26 release org.
- Attempts to modify (update or delete) existing custom nodes and attributes for a context definition will fail when your context definition is in an active state. To apply these changes, you must first deactivate the definition on the target org, make the necessary modifications, and then reactivate the context definition.
- The activation or deactivation of a context definition as an action within a deployment package isn’t supported and will cause the deployment to fail. These state changes must be performed as a separate, manual step in the target org, outside of the deployment process.
- Changing the default status of a context mapping as an action within a deployment package isn’t supported and will cause the deployment to fail. Any change to a mapping's default status must be performed as a separate, manual step in the target org.