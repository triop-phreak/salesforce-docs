---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5335688f93c4d76ac7e3c066b279e421b64417c5e117165ee7da2fcf101d6bd3
title: ContentBlockByName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/content/mc-ampscript-reference-content-block-by-name.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1b8b018691e3d6dd5a4e79012156ec785f675a11f55ddd5d394e2a11ad0ef60
products:
  - Marketing Cloud Engagement
---
# ContentBlockByName()

Returns the content contained in a content block by referencing its name.

In Marketing Cloud Engagement, the function retrieves a content block from Content Builder by name. This function returns content from Content Builder. For Classic Content areas, use the [ContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area.md) function.

In Marketing Cloud Next, the function retrieves a content block from the Marketing Content Management System by its API name. If more than one version of the content block is available, the function retrieves the version that was published most recently.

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
ContentBlockByName(contentBlockName,
                   impressionRegionName,
                   boolErrorOnMissingContentBlock,
                   errorMessage, statusCode)
```

The `ContentBlockByName()` function has five parameters:

- `contentBlockName` (string): Required. The full path of the content block to retrieve.
- `impressionRegionName` (string): The name of the impression region to associate with the content block.
- `boolErrorOnMissingContentBlock` (boolean): If `true`, the function returns an error if the content block can’t be found. If `false`, the function doesn’t return an error. The default value is `true`.
- `errorMessage` (string): The content to return if an error occurs while retrieving the content block.
- `statusCode` (number): The exit code of the function. A value of `0` indicates the function found the content block and successfully rendered the content. A value of `-1` indicates either no content or an invalid content block.

## Usage

To call the function, provide the name of the content block that you want to return.

```
%%[
  Set @ContentBlockName = "Content Builder\Weekly Portfolio"
]%%
<p>%%=ContentBlockByName(@ContentBlockName)=%%</p>

```

If the function finds the content block, it returns the content in it. Otherwise, it returns an error message.

### Adding an Impression Region

You can optionally begin an impression region when you insert the content block. This example inserts the content block with the name "Content Builder\Weekly Portfolio" and creates an impression area called "bodytext" at the same time.

```
%%[
  Set @ContentBlockName = "Content Builder\Weekly Portfolio"
]%%
<p>%%=ContentBlockByName(@ContentBlockName, "bodytext")=%%</p>

```

Use the `EndImpressionRegion()` function to denote the end of the impression region.

### Using the Status Code

You can use the status code parameter to show fallback content if the function wasn’t able to retrieve the content block.

```
%%[
Var @Content, @ContentBlockName, @StatusCode
Set @ContentBlockName = "Content Builder\Weekly Portfolio"
Set @Content = ContentBlockByName(@ContentBlockName, "bodytext", false, "We're sorry, but something went wrong... ", @StatusCode)

Output(@Content)

If @StatusCode == -1 then
Output(Concat('Visit the <a href="https://www.example.com/help">Example.com Help Pages</a> for more information.'))
EndIf
]%%
```

If the specified content block is found, the function outputs the content of the content block. Otherwise, the function outputs the fallback message and the message shown in the `If` statement.

## See Also

- [ContentAreaByName()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area-by-name.md)
- [ContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area.md)
- [ContentBlockById()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.md)
- [ContentBlockByKey()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-key.md)
- [EndImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-end-impression-region.md)
