---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 114cf55659ede1208d5a8d046a3abff011e58af4c0d3deeb3bd0fa2e64afc4b5
title: SOAP Headers for Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/soap-headers/intro-api-tooling-soap-headers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/soap-headers/intro-api-tooling-soap-headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f6226a62c54fd3a21dcf8f6161589c596ebfb6dbed61df6c999f5557fddbab5
products:
  - Salesforce Platform
---

# SOAP Headers for Tooling API

Tooling API provides SOAP headers similar to the SOAP API headers.

Control the behavior of SOAP calls:

- [AllOrNoneHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_allornoneheader.htm)

  Allows a call to roll back all changes unless all records are processed successfully.

- [AllowFieldTruncationHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_allowfieldtruncation.htm)

  Specifies that for some fields, when a string is too large, the operation fails. Without the header, strings for these fields are truncated.

- [CallOptions](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_calloptions.htm)

  Specifies the API client identifier.

- [DebuggingHeader](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_debuggingheader.htm)

  Specifies that the deployment result contains the debug log output, and specifies the level of detail included in the log. The debug log contains the output of Apex tests that are executed as part of a deployment.

- [DisableFeedTrackingHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_disablefeedtracking.htm)

  Specifies that changes made in the current call are tracked in feeds.

- [MetadataWarningsHeader](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-metadatawarningsheader.html)

  Allows you to save metadata even if warnings are returned.

- [PackageVersionHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_packageversionheader.htm)

  Specifies the package version for each installed managed package.

- [SessionHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_sessionheader.htm)

  Specifies the session ID returned from the login server after a successful `login()`. This session ID is used in all subsequent calls.
