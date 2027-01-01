---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2332c8d664a1de1e980718c8cf45772e1dcb1df3141cd169f97e7786673b887b
title: Rich Text Fields in Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_rich_text_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_rich_text_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc86db1756209751247634f5374f4d2d17c4809e937d51291a11271421859a3
description: Use a range of formatting options when you create article content in custom rich text fields. Rich text fields in Knowledge use a different editor than other custom objects. The CKEditor for Knowledge articles is packed with extra features and works differently than other rich text fields. Some features are available only in Lightning Experience.
products:
  - Service Cloud
release: "264"
---
# Rich Text Fields in Knowledge Articles

Use a range of formatting options when you create article content in custom rich text fields. Rich text fields in Knowledge use a different editor than other custom objects. The CKEditor for Knowledge articles is packed with extra features and works differently than other rich text fields. Some features are available only in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Knowledge article rich text area fields offer these extra functions in addition to the standard functions like lists, fonts, and formatting.

- Toggle to source view—edit HTML for complete control of your content
- Use smart links and anchors—link to the latest version of other Knowledge articles, or create anchors within an article
- Embed multimedia content
- Use HTML tables

## Considerations for Rich Text Fields in Knowledge

When you paste content from a web page or another source into the editor, or if you edit the source HTML directly, unsupported tags are removed when you save the article. You don't receive a warning when code is removed. Lightning Knowledge supports more styles than Salesforce Classic. For example, when you use the `style` attribute in Lightning Experience, only the following attributes are removed: `background-image`, `position`, and `z-index`.

Your Salesforce admin can choose whether rich text fields load automatically when users edit an article. To load the rich text editor automatically, go to **Setup** | **Knowledge Settings** and enable Automatically load rich text editor.

Some types of content are removed when rich text fields are used with other features, like when you share Knowledge articles in communication channels. For example, emails don't support embedded videos and conversations via chat, social posts, and messaging support only plain text.

Table properties like cell width or row height can prevent users from seeing the contents in table cells. For example, images that are too wide for the table aren't shown. You can adjust the table properties until the content appears, such as by setting the width to 100% instead of a fixed value or reducing the image size.

The rich text editor loads in an iframe. To load the editor correctly in an iframe, your browser must use appropriate security settings.

#### See Also

- [Rich Text Editor](https://help.salesforce.com/s/articleView?id=platform.fields_using.htm&type=5&language=en_US)
- [Editing Rich Text Area Fields in Records](https://help.salesforce.com/s/articleView?id=platform.fields_using_rich_text_area.htm&type=5&language=en_US)
- [Rich Text Area Field Considerations](https://help.salesforce.com/s/articleView?id=platform.fields_rich_text_area_limitations.htm&type=5&language=en_US)
- [Set Up Actions to Insert Articles into Channels in Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_insert_article_content_email.htm&release=264.0.0&type=5 "With the Lightning Knowledge component and related list actions, support reps can directly embed article content into the body of customer emails and in social, chat, and messaging conversations. Create a communication channel mapping to choose which article fields are included for each record type and channel. Your customers can access article summaries without going to a website. With permissions, some support reps can choose to share internal articles—so they don't have to copy and paste articles that aren't published or are used internally—, while other support reps share only published, external articles.")