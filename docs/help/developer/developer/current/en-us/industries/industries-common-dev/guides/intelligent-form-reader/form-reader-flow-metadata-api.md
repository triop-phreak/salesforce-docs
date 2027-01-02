---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7484529415e85252bae9c6f25ac4442e484f2915609be8239a7f03a5f2907c57
title: Flow for Intelligent Form Reader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/form-reader-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b62c8aaebc221d3aa78ba7ee71e6c0740598aa0c8588674ab7a6e4ae41ec989e
products:
  - Industry Solutions
---

# Flow for Intelligent Form Reader

Represents the metadata associated with a flow. With a flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Intelligent Form Reader exposes additional actionType values for the FlowActionCall metadata type. For more information on Flow and FlowActionCall metadata types, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Intelligent Form Reader include:

  - `fetchActiveOcrTemplates`—Fetch all the active OCR templates present in an org. Available in API version 58.0 and later.
  - `fetchExtractedText`—Fetch the text extracted from an uploaded document. Available in API version 58.0 and later.
  - `initiateTextExtraction`—Extract text from the pages of an uploaded document. Available in API version 58.0 and later.
