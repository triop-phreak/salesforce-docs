---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdd44f1d8e31b3ec0c4b948056265ce7868bb14c3792e3ed306e37deaeee7ba4
title: Limitations for Document Text, Picklists, and Restricted Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_limitation_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_limitation_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3118650dee0f12320a08265461085dff466da0204dc412e5b49a32dd3a9647b6
description: Limits for searching document text, sorting picklists, and searching objects with hidden fields can impact search results.
products:
  - Cross Cloud
release: "264"
---
# Limitations for Document Text, Picklists, and Restricted Fields

Limits for searching document text, sorting picklists, and searching objects with hidden fields can impact search results.

## Documents

You can search document text using the global search bar and Chatter feed search, but there are some limitations on document type and file size. For supported document types, the first 1,000,000 characters of text are searched. If a file exceeds that character maximum, the text beyond this limit within the file isn’t searched. The file name, description, type, and owner fields are always searched.

For .csv files, if your file contains comma-separated content without whitespace (ex. "aaa,bbb,ccc"), the string doesn’t break up properly when it indexes. And when you search for individual items in your file, you don't get the right result. To get better results, consider using a different delimiter such as a semi-colon.

  
| File Type | File Extensions | Maximum Size |
| --- | --- | --- |
| HTML (only the text within a `<body>` tag) | .htm, .html, .xhtml | 5 MB |
| PDF | .pdf | 25 MB |
| PPT | .ppt, .pptx, .pptm | 25 MB |
| RTF | .rtf | 5 MB |
| Text | .c, .cpp, .css.csv, .ini, .java, .log, .sql, .txt | 5 MB |
| Word | .doc, .docs,.docm | 25 MB |
| XLS | .xls, .xlsx..xlsm | 5 MB, or a maximum cell limit of 100,000 cells |
| XML | .xml | 5 MB |

## Sorting Picklists

On the search results page, you can’t select column headings to sort multi-select picklist fields because that field type can’t be sorted.

## Search for Objects with Restricted Field Access

Search doesn’t return results for records with fields protected by field level security. For example, an Admin or end-user searches for Las Vegas in Accounts. The Account fields Billing Address and Shipping Address are protected by field level security. Salesforce does a keyword search, matching the terms Las Vegas, Las, and Vegas in the searchable fields. No results are returned for records that match only the Billing Address and Shipping Address fields. These fields are protected so access to them is restricted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note In some rare situations, when search terms match field values protected by field-level security, the associated records are returned, but without the protected fields and their values.

#### See Also

- [Customize Search with Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_find_objects_fields.htm&release=264.0.0&type=5 "Customize the search experience for different channels and user needs. Provide relevant results and manage your configurations.")
- [How Search Breaks Up Information](https://help.salesforce.com/s/articleView?id=ai.search_terms.htm&release=264.0.0&type=5 "To efficiently store and find information, the search engine breaks up record content into smaller pieces, called tokens. The tokens are stored in the search index. See how common types of information, including emails, websites, and phone numbers are tokenized.")