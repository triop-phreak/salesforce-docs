---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd85ff4ada4199d301302318d8c5d743b9f170c63475eee9b78b598e39b2f2c
title: Retrieving Managed or Unmanaged Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-migration-guide/guides/daas/forcemigrationtool-retrieve-packaged.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-migration-guide/guide/forcemigrationtool-retrieve-packaged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79848748dc86c11220b8cd20d36bcda07d1697f8dfe7984d4979881d8e799e0c
products:
  - Salesforce Platform
---

# Retrieving Managed or Unmanaged Packages

**note:** The Ant Migration Tool is retired with Spring ’24. The tool continues to function as-is for future API versions but isn’t updated with new functionality and isn’t supported. If Salesforce adds a new feature that is incompatible with Ant, the Ant Migration Tool won't be updated to support it. To manage metadata changes, switch to Salesforce CLI for a modern, supported developer experience.

Packages are useful for distributing related bundles of metadata across multiple instances or organizations, via Lightning Platform AppExchange. However, you can use the Ant Migration Tool to freely retrieve and deploy packaged metadata without using AppExchange. You retrieve both managed and unmanaged packages in the same way.

To retrieve a package, specify a `packageNames` parameter in the build.xml file. For example:

```xml
<target name="retrieveNamedPackage">
  <sf:retrieve 
      username="${sf.username}" 
      password="${sf.password}"
      sessionId="${sf.sessionId}" 
      serverurl="${sf.serverurl}" 
      retrieveTarget="projectFolder" 
      packageNames="mySourcePackage"/>
</target>

```

