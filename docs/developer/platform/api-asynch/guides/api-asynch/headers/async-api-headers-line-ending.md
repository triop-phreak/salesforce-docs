---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d64ec2ddea33675fb36e4270055f13fa6132fc73dda16728c8842fa5bd8f546
title: Line Ending Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/headers/async-api-headers-line-ending.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-line-ending.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b7700a50a0cf130fd1b23d0362e98da21363aafa68bd3035719ad4024205753
products:
  - Salesforce Platform
---

# Line Ending Header

Use `Sforce-Line-Ending` to optionally specify line break types.

When you’re creating a bulk upload job, the Line Ending request header lets you specify whether line endings are read as line feeds (LFs) or as carriage returns and line feeds (CRLFs) for fields of type `Text Area` and `Text Area (Long)`.

## Header Field Name and Values

**Field name:** `Sforce-Line-Ending`

**Field values:**

-   `LF`. Line endings are read as LFs.
-   `CRLF`. Line endings are read as CRLFs.

**Example:** `Sforce-Line-Ending: CRLF`

