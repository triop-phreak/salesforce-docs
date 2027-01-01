---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 757118647f3f080f8c5d1c797cd95789513c7c290fa3d7c5b4cd8607a3af739f
title: Right-to-Left (RTL) Language Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_rtl_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_rtl_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e5f43939d9ca52684df252a2fd65703f9e61a37ff6ce49ebc20fe135dcf344a
description: For right-to-left language users, search supports Hebrew and Arabic as end-user languages and Urdu as a platform language. For these languages, Salesforce provides limited support for global search and lookup search features in Lightning Experience.
products:
  - Cross Cloud
release: "264"
---
# Right-to-Left (RTL) Language Limitations

For right-to-left language users, search supports Hebrew and Arabic as end-user languages and Urdu as a platform language. For these languages, Salesforce provides limited support for global search and lookup search features in Lightning Experience.

    
| Search Feature | Arabic | Hebrew | Urdu | Notes |
| --- | --- | --- | --- | --- |
| Boolean and phrase operators | Yes | Yes | Yes | Only English operators supported. |
| Exact match | Yes | Yes | Yes | For Arabic and Urdu, search is limited to exact match. |
| Proximity of terms | No | Yes | No | The structure of the Hebrew language can make proximity of terms less effective. |
| Salesforce mobile app, or any mobile app or browser | No | No | No |   |
| Salesforce Knowledge search | Yes | Yes | Yes | Limitations for global search also apply to Knowledge search. Knowledge advanced filters don’t support RTL languages. |
| Lemmatization | No | Yes | No |   |
| Stemming | No | Yes | No |   |
| Synonym groups | No | Yes | No | Type-ahead results aren’t supported with synonym groups. |

#### See Also

- [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)
- [Right-to-Left (RTL) Language Support](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_rtl.htm&type=5&language=en_US)
- [Improve the Knowledge Article Search Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_search_improve.htm&type=5&language=en_US)