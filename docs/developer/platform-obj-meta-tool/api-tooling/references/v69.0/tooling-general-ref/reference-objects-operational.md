---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aec1ff1a6e76eeddf786b0e93f19f1471ec959d8a6e6d3108e65f0b23bf4a48d
title: Operational Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-general-ref/reference-objects-operational.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/reference-objects-operational.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 541ea2be2cd6e120a7ee0a2c8a61a4435358e8b2ee147d8e7872928985197a0d
products:
  - Salesforce Platform
---

# Operational Objects

Use the following objects for Tooling API operations.

- **[ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.html)**: Allows you to compile and asynchronously deploy a MetadataContainer object to your organization.
- **[DeployDetails](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_deploydetails.htm)**: A complex type that contains detailed XML for any compile errors reported in the asynchronous request defined by a ContainerAsyncRequest object.
- **[MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.html)**: Manages working copies of ApexClassMember, ApexTriggerMember, ApexPageMember, and ApexComponentMember objects, including collections of objects to be deployed together.
- **[OperationLog](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-operationlog.html)**: Represents long-running or asynchronous operations triggered and tracked through Tooling API.

The following Tooling API objects are used internally by the Developer Console.

- IDEPerspective

- IDEWorkspace

- User.WorkspaceId
