---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0da1bef0dfe86add7bc1a63bd9db65da249b7fd5bec4de944f5c1c11f89cfbf5
title: Deploy Apex Using Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/deploying/apex-deploying-metadataapi.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-metadataapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbdb2ddde55d91af1971aad1df3e9c2ea4e8f45779b20b9084d89b0e8bfb80f
products:
  - Salesforce Platform
---

# Deploy Apex Using Metadata API

Use Metadata API to deploy customization information, such as custom object definitions for your org.

To deploy custom metadata, use the `Metadata.Operations.enqueueDeployment()` method to asynchronously deploy metadata to the current org. For more information, see [Operations Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Operations.htm).

**note:** If a single deployment has over 2,000 Apex classes, [ApexCodeCoverage](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcodecoverage.htm) objects for the deployed classes are deleted even if the deployment fails or is rolled back. ApexCodeCoverageAggregate objects aren’t affected.

**See Also**

- [_Metadata API Developer Guide_: deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html)
- [_Metadata API Developer Guide_: Run Relevant Apex Tests in a Deployment](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-relevant-tests.html)
- [_Using Salesforce Features with Apex_: Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_metadata.htm)
