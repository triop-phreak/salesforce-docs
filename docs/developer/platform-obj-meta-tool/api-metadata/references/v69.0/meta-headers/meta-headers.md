---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00fc3dca88c5f75225f37c5c5fd804f8c2b69a7eb9e5d3d7c00664a99f9f3bfa
title: Headers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-headers/meta-headers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1e26bc41ca67efca819769fda3854916202b244ef79b3bb73670ad2336a3c96
products:
  - Salesforce Platform
---

# Headers

Use headers in Metadata API calls to set options for each call.

- **[AllOrNoneHeader](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-allornoneheader.md)** - Indicates whether to roll back all metadata changes when some of the records in a call result in failures.

- **[CallOptions](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-calloptions.md)** - Specifies the API client identifier.

- **[DebuggingHeader](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-debuggingheader.md)** - Specifies that the deployment result contains the debug log output, and specifies the level of detail included in the log. The debug log contains the output of Apex tests that are executed as part of a deployment.

- **[SessionHeader](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-headers/meta-sessionheader.md)** - Specifies the session ID that the login call returns. This session ID is used to authenticate all subsequent Metadata API calls.
