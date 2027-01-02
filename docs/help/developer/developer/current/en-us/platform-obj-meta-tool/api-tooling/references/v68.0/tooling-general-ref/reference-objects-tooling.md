---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e30dda9c061d5b3aa1f937b49cd0ab0d6686899292881604c4995ad45d204e54
title: Tooling Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-general-ref/reference-objects-tooling.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/reference-objects-tooling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd0b395574696cc1d1a807c15d61d72e807ce8b354c68bdd78aba755b63770b9
products:
  - Salesforce Platform
---

# Tooling Objects

Use these objects to build tools around test results, debugging, code coverage, and more.

- **[ApexCodeCoverage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcodecoverage.html)**: Represents code coverage test results for an Apex class or trigger.
- **[ApexCodeCoverageAggregate](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcodecoverageaggregate.html)**: Represents aggregate code coverage test results for an Apex class or trigger. Available in Tooling API version 29.0 and later.
- **[ApexExecutionOverlayAction](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexexecutionoverlayaction.html)**: Specifies an Apex code snippet or SOQL query to execute at a specific line of code in an Apex class or trigger. Optionally, generates a heap dump.
- **[ApexExecutionOverlayResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexexecutionoverlayresult.html)**: Represents the result from the Apex code snippet or SOQL query defined in the associated ApexExecutionOverlayAction, and the resulting heap dump if one was returned.
- **[ApexLog](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexlog.html)**: Represents a debug log.
- **[ApexOrgWideCoverage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexorgwidecoverage.html)**: Represents code coverage test results for an entire organization.
- **[ApexResult ](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexresult.htm)**: A complex type that represents the result of Apex code executed as part of an ApexExecutionOverlayAction, returned in an ApexExecutionOverlayResult .
- **[ApexTestQueueItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestqueueitem.html)**: Represents a single Apex class in the Apex job queue.
- **[HeapDump](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_heapdump.htm)**: A complex type that represents a heap dump in an ApexExecutionOverlayResult object.
- **[SOQLResult](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_soqlresult.htm)**: A complex type that represents the result of a SOQL query in an ApexExecutionOverlayResult object.
- **[SymbolTable](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_symboltable.htm)**: A complex type that represents all user-defined tokens in the `Body` of an ApexClass, ApexClassMember, or ApexTriggerMember and their associated line and column locations within the `Body`.
- **[TraceFlag](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-traceflag.html)**: Represents a trace flag that triggers an Apex debug log at the specified logging level.
