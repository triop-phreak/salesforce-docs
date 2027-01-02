---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75c87dcecd2d42ebde9bd2a4a94053659559847fd568368a606242b151f51087
title: Content Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/content/mc-ampscript-reference-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e17d9f267d0154428672c8d427f1c0f6f0c475eee3f7c50edc0e05901d167371
products:
  - Marketing Cloud Engagement
---
# Content Functions

Use the Content functions to modify and retrieve content.

In Marketing Cloud Engagement, use these functions to interact with content in Content Builder, Classic Content Areas, and your Portfolio.

Some of these functions can also be used in Marketing Cloud Next. In Marketing Cloud Next, these functions interact with content in your marketing Content Workspace.

This table lists all of the AMPscript functions related to managing content. The value in the Engagement column indicates whether Marketing Cloud Engagement supports the function. The value in the Next column indicates whether Marketing Cloud Next supports the function.

| Function Name                                                                         | Description                                                                               | Engagement  | Next        |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------- | ----------- |
| [AttachFile()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-attach-file.md)                         | Attaches a file to an outgoing email message.                                             | ✅&nbsp;Yes | ❌ No       |
| [BarcodeUrl()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-barcode-url.md)                         | Generates a barcode based on an input string.                                             | ✅ Yes      | ❌ No       |
| [BeginImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-begin-impression-region.md)  | Denotes the beginning of a region to track with impression tracking.                      | ✅ Yes      | ✅&nbsp;Yes |
| [BuildOptionList()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-build-option-list.md)              | Creates a set of `<option>` tags that you can integrate into an HTML form on a CloudPage. | ✅ Yes      | ❌ No       |
| [BuildRowsetFromJson()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-build-rowset-from-json.md)     | Creates a rowset from JSON data.                                                          | ✅ Yes      | ✅ Yes      |
| [BuildRowsetFromString()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-build-rowset-from-string.md) | Creates a rowset from a character string.                                                 | ✅ Yes      | ✅ Yes      |
| [BuildRowsetFromXml()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-build-rowset-from-xml.md)       | Creates a rowset from XML data.                                                           | ✅ Yes      | ✅ Yes      |
| [ContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area.md)                               | Returns content contained in the specified content area by referencing its ID.            | ✅ Yes      | ❌ No       |
| [ContentAreaByName()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-area-by-name.md)                 | Returns content contained in the specified content area by referencing its name.          | ✅ Yes      | ❌ No       |
| [ContentBlockById()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.md)                   | Returns the content contained in a content block by referencing its ID.                   | ✅ Yes      | ✅ Yes      |
| [ContentBlockByKey()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-key.md)                 | Returns the content contained in a content block by referencing its key.                  | ✅ Yes      | ✅ Yes      |
| [ContentBlockByName()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-name.md)               | Returns the content contained in a content block by referencing its name.                 | ✅ Yes      | ✅ Yes      |
| [ContentImageById()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-image-by-id.md)                   | Returns the path to an image from Content Builder by referencing its ID.                  | ✅ Yes      | ❌ No       |
| [ContentImageByKey()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-image-by-key.md)                 | Returns the path to an image from Content Builder by referencing its key.                 | ✅ Yes      | ❌ No       |
| [EndImpressionRegion()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-end-impression-region.md)      | Denotes the end of an impression tracking region.                                         | ✅ Yes      | ✅ Yes      |
| [GetPortfolioItem()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-get-portfolio-item.md)            | Returns the content of a file in your Portfolio.                                          | ✅ Yes      | ❌ No       |
| [Image()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-image.md)                                    | Returns the path to an image from your Portfolio by referencing its ID.                   | ✅ Yes      | ❌ No       |
| [TransformXml()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-transform-xml.md)                     | Apply an XSL transformation to XML data.                                                  | ✅ Yes      | ❌ No       |
| [TreatAsContent()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-treat-as-content.md)                | Treats a string as though it came in from a content area.                                 | ✅ Yes      | ❌ No       |
| [TreatAsContentArea()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-treat-as-content-area.md)       | Treats content from a data extension as though it came from a content area.               | ✅ Yes      | ❌ No       |
| [WAT() and WATP()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-wat.md)                             | Returns the values of a Web Analytics Tracking (WAT) parameter.                           | ✅ Yes      | ❌ No       |
