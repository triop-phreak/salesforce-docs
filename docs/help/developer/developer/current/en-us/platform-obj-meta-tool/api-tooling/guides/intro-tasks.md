---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1563ead1cfac1b80a380c2684e7048fd2f5f88e37d26ca90372084eea6fc4c4
title: When to Use Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-tasks.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-tasks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3315933f31a8046cdedbf9663d8b48e6db288dbc4c8709955e7fc48aec63b35
products:
  - Salesforce Platform
---

# When to Use Tooling API

Use Tooling API when you need fine-grained access to an org’s metadata. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. Smaller retrieves improve performance, which makes Tooling API a better fit for developing interactive applications.

Because Tooling API allows you to change just one element within a complex type, it can be easier to use than Metadata API. Other use cases include:

- Source control integration
- Continuous integration
- Apex classes or trigger deployment

Some of the specific tasks you can accomplish using the Tooling API:

- Retrieve metadata about an object’s field.

  Use [FieldDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_fielddefinition.htm).

- Retrieve custom or standard object properties.

  Use [EntityDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_entitydefinition.htm).

- Manage working copies of Apex classes and triggers and Visualforce pages and components.

  Use [ApexClassMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexclassmember.htm), [ApexTriggerMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apextriggermember.htm), [ApexPageMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexpagemember.htm), [ApexComponentMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcomponentmember.htm), and [MetadataContainer](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_metadatacontainer.htm).

- Manage working copies of static resource files.

  Use [StaticResource](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_staticresource.htm).

- Check for updates and errors in working copies of Apex classes and triggers and Visualforce pages and components.

  [ContainerAsyncRequest](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_containerasyncrequest.htm)

- Commit changes to your organization.

  Use [ContainerAsyncRequest](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_containerasyncrequest.htm).

- Set heap dump markers.

  Use [ApexExecutionOverlayAction](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexexecutionoverlayaction.htm)

- Overlay Apex code or SOQL statements on an Apex execution.

  Use [ApexExecutionOverlayAction](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexexecutionoverlayaction.htm).

- Execute anonymous Apex.

  For sample code, see [SOAP Calls](https://developer.salesforce.com/docs/platform/api-tooling/references/soap-calls/intro-soap-overview.html) and [REST Overview](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-overview.md).

- Generate log files for yourself or for other users.

  Set checkpoints with [TraceFlag](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_traceflag.htm)

- Access debug log and heap dump files.

  Use [ApexLog](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexlog.htm) and [ApexExecutionOverlayResult](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexexecutionoverlayresult.htm).

- Manage custom fields on custom objects.

  Use [CustomField](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_customfield.htm).

- Access code coverage results.

  Use [ApexCodeCoverage](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcodecoverage.htm), [ApexOrgWideCoverage](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexorgwidecoverage.htm), and [ApexCodeCoverageAggregate](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcodecoverageaggregate.htm).

- Execute tests, and manage test results.

  Use [ApexTestQueueItem](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apextestqueueitem.htm) and [ApexTestResult](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apextestresult.htm).

- Manage validation rules and workflow rules.

  Use [ValidationRule](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_validationrule.htm) and [WorkflowRule](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_workflowrule.htm).

**See Also**

- [REST Overview](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-overview.md)
- [SOAP Calls](https://developer.salesforce.com/docs/platform/api-tooling/references/soap-calls/intro-soap-overview.html)
