---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dad1ab3cf37a7dc110ba72a0c35552343a8762d67a44f04c22980af1eac8f89
title: Org Development Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/development-models/codebuilder-org-dev-model.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-org-dev-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe00cf0d0661eb3b934174c32ccd9295d2238e86a54a1522271b610782d8a895
products:
  - Agentforce
---
# Org Development Model

Use the Org Development model to work with org such as sandboxes, Developer Edition (DE) orgs, or Trailhead Playgrounds. With this development model, you deploy sets of changes to test orgs, such as sandboxes, and then to your production org. For example, it’s common to use a Developer sandbox or Developer Edition org during the development phase, and move to other sandbox types for integration, testing, and staging. Eventually, you deploy your changes to a production org. You can connect VS Code to any of these orgs to deploy or retrieve metadata.

For more information, see the [Org Development Model](https://trailhead.salesforce.com/content/learn/modules/org-development-model) Trailhead module.

![Demo](https://developer.salesforce.com/docs/platform/media/vscode/changeset-demo.gif)

To develop with this model:

1. Create a project or open an existing project.
2. Use the Org Picker to authorize an org for testing your changes.
3. Retrieve source from the default org.
4. During development, deploy source to the default org.


## See Also

- [Create Projects](https://developer.salesforce.com/docs/platform/code-builder/create-projects/codebuilder-create-projects.md)
- [Deploy and Retrieve Code](https://developer.salesforce.com/docs/platform/code-builder/deploy-retrieve/codebuilder-deploy-retrieve.md)
- _Salesforce Developers Blog_: [Choose the Right Salesforce Org for the Right Job](https://developer.salesforce.com/blogs/2024/05/choose-the-right-salesforce-org-for-the-right-job)
