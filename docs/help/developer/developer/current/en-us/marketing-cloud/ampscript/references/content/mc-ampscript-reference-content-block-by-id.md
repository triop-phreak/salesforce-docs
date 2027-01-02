---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed050bae0060db51d947c0fda5a7cc96714e1e43d5aa32b01f3dc9ed95fb498a
title: ContentBlockById()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/content/mc-ampscript-reference-content-block-by-id.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c88961badc8808660d1613db6920cacae8bcb56ab258389681302864964de7f
products:
  - Marketing Cloud Engagement
---
# ContentBlockById()

Returns the content contained in a content block.

In Marketing Cloud Engagement, the function retrieves a content block from Content Builder by its ID. This function returns content from Content Builder. For Classic Content areas, use the [ContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area.md) function.

In Marketing Cloud Next, the function retrieves a content block from the Marketing Content Management System by its content key. If more than one version of the content block is available, the function retrieves the version that was published most recently.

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

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
ContentBlockbyId(contentBlockId,
                 impressionRegionName,
                 boolErrorOnMissingContentBlock,
                 errorMessage, statusCode)
```

The `ContentBlockbyId()` function has five parameters:

- `contentBlockId` (number): Required. The ID of the content block to retrieve.
- `impressionRegionName` (string): The name of the impression region to associate with the content block.
- `boolErrorOnMissingContentBlock` (boolean): If `true`, the function returns an error if the content block can’t be found. If `false`, the function doesn’t return an error. The default value is `true`.
- `errorMessage` (string): The content to return if an error occurs while retrieving the content block.
- `statusCode` (number): The exit code of the function. A value of `0` indicates the function found the content block and successfully rendered the content. A value of `-1` indicates either no content or an invalid content block.

## Usage

To call the function, provide the ID (Marketing Cloud Engagement) or content key (Marketing Cloud Next) of the content block that you want to return.

```
%%[
  Set @ContentBlockId = 52413
]%%
<p>%%=ContentBlockById(@ContentBlockId)=%%</p>

```

If the function finds the content block, it returns the content in it. Otherwise, it returns an error message.

### Adding an Impression Region

In Marketing Cloud Engagement, you can optionally begin an impression region when you insert the content block. This example inserts the content block with the ID 52413 and creates an impression area called "bodytext" at the same time.

```
%%[
  Set @ContentBlockId = 52413
]%%
<p>%%=ContentBlockById(@ContentBlockId, "bodytext")=%%</p>
```

Use the `EndImpressionRegion()` function to denote the end of the impression region.

### Using the Status Code

Use the status code parameter to show fallback content if the function couldn’t retrieve the content block.

```
%%[
Var @Content, @ContentBlockId, @StatusCode
Set @ContentBlockId = 52413
Set @Content = ContentBlockById(@ContentBlockId, "bodytext", false, "We're sorry, but something went wrong... ", @StatusCode)

Output(@Content)

If @StatusCode == -1 then
Output(Concat('Visit the <a href="https://www.example.com/help">Example.com Help Pages</a> for more information.'))
EndIf
]%%
```

If the specified content block is found, the function outputs the content of the content block. Otherwise, the function outputs the fallback message and the message shown in the `If` statement.

## See Also

- [ContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area.md)
- [ContentBlockByKey()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-key.md)
- [ContentBlockByName()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-name.md)
- [EndImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-end-impression-region.md)
