---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23fa39ab82bbde0560014524d6214f23854457e3045c99738a67dbfdd11fd0c0
title: Deploy Apex Using Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/deploying/apex-deploying-metadataapi.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-metadataapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01cf30ce4de5def133c5a58b300a5d08057572233f0cf1a08136495d198a6a7
products:
  - Salesforce Platform
---

# Deploy Apex Using Metadata API

Use Metadata API to deploy customization information, such as custom object definitions for your org.

To deploy custom metadata, use the `Metadata.Operations.enqueueDeployment()` method to asynchronously deploy metadata to the current org. For more information, see [Operations Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Operations.htm).

**note:** If a single deployment has over 2,000 Apex classes, [ApexCodeCoverage](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcodecoverage.htm) objects for the deployed classes are deleted even if the deployment fails or is rolled back. ApexCodeCoverageAggregate objects aren’t affected.

**See Also**

- [_Metadata API Developer Guide_: deploy()](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm)
- [_Using Salesforce Features with Apex_: Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_metadata.htm)
