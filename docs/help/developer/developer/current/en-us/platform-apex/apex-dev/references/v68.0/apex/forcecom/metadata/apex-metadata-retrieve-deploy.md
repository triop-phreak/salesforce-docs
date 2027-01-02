---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc4b422dcd8b024ec36f659f95fd31702ac5f0f96be49eb620ad1a80f669622
title: Retrieving and Deploying Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/metadata/apex-metadata-retrieve-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata-retrieve-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11fa4028bb4d9c00e110cf9a0dbf2aee6076694ecee7de2f6dffa668832642c2
products:
  - Salesforce Platform
---

# Retrieving and Deploying Metadata

Retrieve and deploy metadata by using the `Metadata.Operations` class.

Use the `Metadata.Operations.retrieve()` method to synchronously retrieve metadata from the current org. Provide a list of metadata component names that you want to retrieve. Salesforce returns a list of matching component data, represented by component classes that derive from `Metadata.Metadata`.

Use the `Metadata.Operations.enqueueDeployment()` method to asynchronously deploy metadata to the current org. Deployment is queued for asynchronous processing. When deploying metadata, you can create and update components but not delete them. There are limitations on which components that apps and packages can deploy and which types of apps and packages can deploy to which types of orgs. There are also service protection limitations on how many deployments that you can enqueue at one time from Apex. For more information, see [Security Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata-security.md#security-considerations).

Use the full name of the metadata component when retrieving and deploying metadata. The full name can include the namespace, metadata type, and component name. If you’re updating components in a namespace, you must qualify the namespace for the component in the full name. For example, the full name for a custom metadata MDType1\_\_mdt component named Component1 that is contained in the myPackage namespace is myPackage\_\_MDType1\_\_mdt.myPackage\_\_Component1. For more information on the metadata component full name syntax, see [Metadata base type](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) in the _Metadata API Developer Guide_.

You can retrieve and deploy metadata in post install scripts. In uninstall scripts, you can only retrieve, not deploy, metadata from Apex code.

See [Metadata.Operations](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Operations.htm) for code examples for retrieving and deploying metadata.
