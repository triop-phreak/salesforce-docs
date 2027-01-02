---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f67be395036300824cdbc297fa2e07716d44a9b8a96215cb46e6e45dc1a262a
title: Deploy Metadata to Production
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-deploy-prod.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-deploy-prod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a43e922e471386d989ea095f9eea69ea0907b57977c8b1a53116eab139d76b
products:
  - Salesforce Platform
---

# Deploy Metadata to Production

In the final step of the development cycle, move customizations from a source control system such as Git into production with Metadata API.

When your team finishes integration tests and is ready to deploy to production, move the completed customizations from a local environment to the repository. For the release, move metadata from the repository to production by pulling the updated repository back to the local environment with Git commands. Next, deploy metadata to production with Metadata API deploy call.

Moving metadata to production requires a deploy call instead of a push command because the deploy call deploys the entire metadata model and not just changes in the metadata.

**Deploy Recent Validation**

A regular deploy call executes automated Apex tests that can take a long time to complete. To skip tests for validated components and deploy components to production quickly, use the deploy recent validation option.

**See Also**

- [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html)
- [force:source:push Command](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_source.htm#cli_reference_force_source_push)
- [Deploy a Recently Validated Component Set Without Tests](https://developer.salesforce.com/docs/platform/api-metadata/using/meta-rest-deploy-recentvalidation.md)
