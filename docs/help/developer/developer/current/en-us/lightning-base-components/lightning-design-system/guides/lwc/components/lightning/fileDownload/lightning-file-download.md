---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e118b79ddf024eabd5bf56c172f58cfda017fed2e129ba384033b548b643d36b
title: File Download
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/fileDownload/lightning-file-download.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-file-download.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2945892eec7a7a530f58bbe549cb4fb1b0670815a97ffd8091e2135f184790a5
products:
  - Salesforce Platform
---
# File Download

**`lightning/fileDownload`**

Download a file in an LWR site in Experience Cloud.

**For Use In**

Experience Builder Sites


**Develop**


Add file downloads to Experience Cloud sites that use the Build Your Own (LWR) template.

To create a component that downloads a file, import `generateUrl` from `lightning/fileDownload`. Use the `generateUrl` function and pass in the record ID number of the files that you want to download. This function supports Content Document, Content Version, Attachment, or Document record IDs.

```javascript
import { generateUrl } from "lightning/fileDownload";
```

For this module's documentation, see the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-file-download-api.html).



**Specifications**





