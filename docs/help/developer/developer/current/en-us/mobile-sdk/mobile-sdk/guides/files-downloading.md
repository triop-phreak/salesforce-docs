---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 462699e7a82b2cfc348a6561e2a7787104fc1b57e2f59edc5072b9668f481a0e
title: Downloading Files and Managing Sharing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-downloading.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-downloading.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3fec98a589a50c485066ff09b85d21316342dedd7e004c45d49a29cd996c9cd
products:
  - Mobile App
---
# Downloading Files and Managing Sharing

Salesforce Mobile SDK provides convenience methods that build specialized REST requests for file download and sharing operations. You can use these requests to:

- Access the byte stream of a file.
- Download a page of a file.
- Preview a page of a file.
- Retrieve details of File records.
- Access file sharing information.
- Add and remove file shares.

## Pages in Requests

The term “page” in REST requests can refer to either a specific item or a group of items in the result set, depending on the context. When you preview a page of a specific file, for example, the request retrieves the specified page from the rendered pages. For most other requests, a page refers to a section of the list of results. The maximum number of records or topics in a page defaults to 25.

The response includes a `NextPageUrl` field. If this value is defined, there is another page of results. If you want your app to scroll through pages of results, you can use this field to avoid sending unnecessary requests. You can also detect when you’re at the end of the list by simply checking the response status. If nothing or an error is returned, there’s nothing more to display and no need to issue another request.
