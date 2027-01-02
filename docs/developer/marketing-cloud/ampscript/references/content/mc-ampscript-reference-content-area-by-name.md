---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5166d92a25f2d63a6e62a9910f29e134c940a05eed5d7ab1f66b777c7ec114a7
title: ContentAreaByName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/content/mc-ampscript-reference-content-area-by-name.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd5dacb6fcdc96257b95124b5983e8b89c77f7e5aa92986b585e037ec3a560f
products:
  - Marketing Cloud Engagement
---
# ContentAreaByName()

Returns content from a classic content area.

**note:** This function retrieves classic content areas, which are [no longer supported in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=000381233&type=1). As a result, this function doesn't retrieve any content and shouldn’t be used. This documentation is retained for historical purposes.

To retrieve content blocks created in Content Builder, use the [ContentBlockByName() function](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-name.md).

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

`ContentAreaByName(contentAreaName, impressionRegionName, boolErrorOnMissingContentArea, errorMessage, statusCode)`

The `ContentAreaByName()` function has five parameters:

- `contentAreaName` (string): Required. The name of the content area to retrieve.
- `impressionRegionName` (string): The name of the impression region to associate with the content area.
- `boolErrorOnMissingContentArea` (boolean): If `true`, the function returns an error if the content area can’t be found. If `false`, the function doesn’t return an error. The default value is `true`.
- `errorMessage` (string): The content to return if an error occurs while retrieving the content area.
- `statusCode` (number): An output variable that contains the exit code of the function. A value of `0` indicates the function found the content area and successfully rendered the content. A value of `-1` indicates either no content or an invalid content area.
