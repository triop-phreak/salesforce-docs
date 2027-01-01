---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c61a8af8becbc593347c06d163fd8c9cf6aea3c7c028efc34c10859cd250a51
title: Work with Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b04c62cf609c322760c600826ca8cafddba232d14e59ba507390b06a2f210361
products:
  - Salesforce Platform
---

# Work with Records

Use User Interface API to build UI that lets users create, read, update, and delete Salesforce records. Let’s look at two of the trickier aspects of the API: how to work with child relationships, and how to upload binary files to records.

**note:** User Interface API resources operate on all custom objects and [supported standard objects](https://developer.salesforce.com/docs/platform/user-interface/get-started/ui-api-get-started-supported-objects.md#supported-objects).

- **[Get Child Records](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-child-relationships.md)**


    User Interface API has several resources that include child records in their responses. If a record has many child relationships, a response can be huge and have a negative effect on performance. To get only the records you need, request records for specific child relationships and set the page size of the results.

- **[Build UI for Picklists](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-dependent-picklist.md)**


    User Interface API exposes properties and resources that make it easy for a client to build picklists and dependent picklists.

- **[Upload Binary Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload.md)**


    If a record has a Base64 field, you can upload binary data to the field when you create or update a record.

- **[Prevent Record Duplication with Idempotent Record Writes](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-idempotent.md)**


    Use idempotent record writes to avoid duplication of records and server operations, which can occur when an app or client encounters a network connection issue.

- **[Upload Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document.md)**


    Upload documents and images or update the file with a new version.
