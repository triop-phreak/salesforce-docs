---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fee92e6e461687c50db98b8007dc81aa3ebe467b5692b1acc8a2c5876f542293
title: Flow for Intelligent Document Reader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/intelligent-document-reader-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b81ebc059ed40b937cc85b378fcc3b10f66aad6fa89df2dd70e0e4bc2e7faac
products:
  - Industry Solutions
---

# Flow for Intelligent Document Reader

Represents the metadata associated with a flow. With a flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Intelligent Document Reader exposes additional `actionType` values for the FlowActionCall metadata type. For more information on Flow and FlowActionCall metadata types, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Intelligent Document Reader include:

  - `fetchActiveOcrTemplates`—Fetch all the active OCR templates present in an org. Available in API version 58.0 and later.
  - `fetchExtractedText`—Fetch the text extracted from an uploaded document. Available in API version 58.0 and later.
  - `initiateTextExtraction`—Extract text from the pages of an uploaded document. Available in API version 58.0 and later.
