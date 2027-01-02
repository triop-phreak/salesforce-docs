---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fadc8868ea631b7dfa9d9af62796b12ceb49521f24da180e49940d65e200799c
title: Declarative (File-Based) Metadata API Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/file-based.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/file-based.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7120d4776bccc58cc38dc097a884735907750f4bc58cf3114557c0d18db22e35
products:
  - Salesforce Platform
---

# Declarative (File-Based) Metadata API Calls

Use the [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html) calls to move metadata (XML files) between a Salesforce org and a local file system. After you retrieve your XML files into a file system, you can manage changes in a source-code control system, copy and paste code or setup configurations, diff changes to components, and perform many other file-based development operations. At any time you can deploy those changes to another Salesforce org.

Data in XML files is formatted using the English (United States) locale. This formatting ensures that fields that depend on locale, such as date fields, are interpreted consistently during data migrations between organizations using different languages. Organizations can support multiple languages for presentation to their users.

The [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html) calls are used primarily for these development scenarios:

- Development of a custom application (or customization) in a sandbox organization. After development and testing are completed, the application or customization is then deployed into a production organization using Metadata API.
- Team development of an application in a Developer Edition organization. After development and testing are completed, you can then distribute the application via Lightning Platform AppExchange.

You receive an API notification each time you retrieve 90% or more of the maximum number of custom fields that you can deploy at once with Metadata API. The maximum number of custom fields for one deployment is 45,000. The custom fields retrieved in one package.xml file are: 1) the sum of the fields on each object in the CustomObjects section of package.xml and 2) the sum of the custom fields in the CustomFields section of package.xml.

You can still retrieve above the deployable maximum up to [the limit on total size of retrieved files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm). But you must use more than one deployment to deploy all of the custom fields.

**Example**: Warning: You’ve retrieved 47,000 instances of CustomField. You can’t redeploy all these instances at the same time; the maximum is 45,000.

Don’t use file-based metadata deployment, including package.xml, destructiveChanges.xml, or changesets, for these setup objects.

- [DataStreamDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_datastreamdefinition.htm)
- [DataSourceObject](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_datasourceobject.htm) or DataSourceObject fields
- MktDataLakeObject ([Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion_and_modeling.htm))
- [ObjectSourceTargetMap](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objectsourcetargetmap.htm)
- [MktDataTranObject](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_mktdatatranobject.htm)

Deploying these unsupported objects creates orphaned metadata records. These records block future DataStream and DataKit deployments with errors such as "Data Lake Object ID cannot be empty."

**See Also**

- [Metadata Components and Types](https://developer.salesforce.com/docs/platform/api-metadata/introduction/meta-objects-intro.md)
- [Unsupported Metadata Types](https://developer.salesforce.com/docs/platform/api-metadata/introduction/meta-unsupported-types.md)
- [Metadata Type Limits](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_metadata_type_limits.htm)
