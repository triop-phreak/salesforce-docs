---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d53a0893c8b22d291a1eceb7729c32af469872513723bc451021e47ffef1fe
title: Character Set Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_charactersupport.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_charactersupport.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd5c521c06893431fc70ce883621fe3423e131115ae5308fa828cf39478cb34e
description: CRM Analytics supports UTF-8 characters in dataset column names and values in a predicate expression.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Character Set Support

CRM Analytics supports UTF-8 characters in dataset column names and values in a predicate expression.

CRM Analytics replaces non-UTF-8 characters with the UTF-8 symbol (![Replacement character for non-UTF-8 characters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_security_characterreplacement_for_non_utf8.png)). If CRM Analytics has to replace a non-UTF-8 character in a predicate expression, users may experience unexpected query results.