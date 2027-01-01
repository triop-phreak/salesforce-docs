---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094be969a99087debecb413962e8ce1e0d167c9b185ce4386d7784a83dad2523
title: Extract More Accurate Data from the New Document Reader Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_document_reader.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9e39d85afb149086082bc2d063d8ef0648d34d79b36b419b6b851faeeb62ed7
description: You can now provide field label alternatives and extra instructions to make sure that the agent finds the correct data. The new and improved Document Reader Agent (beta) can extract field values from unstructured documents, such as PDFs and images. Also, the agent can handle multi-value fields and can extract tabular data, such as line items in a PDF.
products:
  - Cross Cloud
release: "262"
---
# Extract More Accurate Data from the New Document Reader Agent (Beta)

You can now provide field label alternatives and extra instructions to make sure that the agent finds the correct data. The new and improved Document Reader Agent (beta) can extract field values from unstructured documents, such as PDFs and images. Also, the agent can handle multi-value fields and can extract tabular data, such as line items in a PDF.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Assign a task to the Document Reader Agent (1). In the Requested information section (2), add a form or the individual fields that you need values for. To extract line items from a document, add a form with a table in it.

![Assigning the agent and adding fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_document_reader_agent_assign.png)

In the Provide Field Instructions for Agent section, optionally provide information to help the agent find what you need. For example, the Invoice Number field can show up as Invoice Number or Invoice # and has these additional instructions for the AI agent: A 6-digit number that starts with 00. If it's a text field, optionally specify if it can have multiple values by entering Yes for Multiple Values.

![Additional instructions for Invoice Number](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_document_reader.png)