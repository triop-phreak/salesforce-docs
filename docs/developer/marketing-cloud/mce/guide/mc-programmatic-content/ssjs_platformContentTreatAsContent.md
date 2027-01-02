---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4810eefdbfd487ea2ec101f88e8a06c2b21a25a903ba31c4b139c5025f63a399
title: TreatAsContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentTreatAsContent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentTreatAsContent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29ba495118a640cb704e9944e71fb59fca3527ef86504f28974af250c363b205
products:
  - Marketing Cloud Engagement
---
# TreatAsContent

Takes a supplied string value and treat it as a content area. This function renders all included dynamic content, scripts, and personalization strings. Use the HTTPGETWRAP command to wrap links for tracking and analytics within this function.

## Syntax

TreatAsContent(1)

## Function Properties

| Ordinal | Type   |              | Description      |
| ------- | ------ | ------------ | ---------------- |
| **1**   | string | **Required** | Provided content |

## Example

```
<script runat="server">
     var content = Platform.Function.TreatAsContent("stringContent");
</script>
```
