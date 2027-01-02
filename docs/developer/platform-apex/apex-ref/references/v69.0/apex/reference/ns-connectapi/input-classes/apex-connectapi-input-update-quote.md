---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b073fb9b81175b0314c56de8a8f7380a4a0c8731069bcf8bd3413aea966ed0c
title: ConnectApi.updateQuoteInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-update-quote.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-update-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb78f9a2e662267bd375973604717f52c74fc2fc4f52a46b74d140cc65ae41d
products:
  - Salesforce Platform
---

# ConnectApi.updateQuoteInput

Input representation for updating the quote status and optionally creating an associated note.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`note`|[`ConnectApi.CommerceNoteInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-commerce-note.md)|Note to be added to the quote.|Optional|67.0|
|`status`|String|New status to apply to the quote. If not specified, the existing status remains unchanged.<br/>Valid values:<br/><ul><li>`Draft`—Renogiate the quote.</li><li>`Denied`—Decline the quote.</li></ul>|Required|67.0|

**See Also**  


-   [updateQuote(webstoreId, quoteId, updateQuoteInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md#updatequotewebstoreid-quoteid-updatequoteinput)
-   [ConnectApi.UpdateQuoteOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-update-quote-output.md)

