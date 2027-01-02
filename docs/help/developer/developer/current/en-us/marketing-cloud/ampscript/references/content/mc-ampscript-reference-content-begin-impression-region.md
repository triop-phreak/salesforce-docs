---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16eb70b3e46810f97fd51ef119eaf01d2b31c20bd70c3c8a71a2696142646b19
title: BeginImpressionRegion()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/content/mc-ampscript-reference-content-begin-impression-region.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-begin-impression-region.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aadb2fb7062b54846750363a1004cbb82ca725776c847382431ec0f233c6c42b
products:
  - Marketing Cloud Engagement
---
# BeginImpressionRegion()

Denotes the beginning of a region to track with impression tracking.

**note:** Impression regions are only supported in outbound messages. CloudPages don't support impression regions.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

## Syntax

```
BeginImpressionRegion(regionName)
```

The `BeginImpressionRegion()` function has one parameter:

- `regionName` (string): Required. The name to assign to the impression region.

## Usage

To call this function, specify a name for the impression region.

```
%%=BeginImpressionRegion("Header")=%%
```

The system begins an impression tracking region called "Header." The function has no output.

Use the `EndImpressionRegion()` function to close the impression region. If the impression region isn’t closed by the end of the email, the system closes it for you automatically.

## See Also

- [EndImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-end-impression-region.md)
- _Salesforce Help_: [Track Content Performance with Impression Regions](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_impression_regions.htm)
