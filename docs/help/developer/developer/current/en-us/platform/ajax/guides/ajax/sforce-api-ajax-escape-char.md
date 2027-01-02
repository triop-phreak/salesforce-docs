---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a3d047826d7a6ff3f91dffafdc61defe881a4d13244a2c6b774bd15698fdf2
title: Differences in Escaping Reserved Characters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-escape-char.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-escape-char.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8886c642444912d144a74c851efa8495a0b6a0ea169dd37057ab609217d9265b
products:
  - Salesforce Platform
---

# Differences in Escaping Reserved Characters

If you have a single quote or backslash in a string literal, use two backslashes instead of one to escape it.

For example, the following statement in a Java client program is valid for finding account names like Bob's B-B-Q.

```java
SELECT ID from ACCOUNT WHERE Name LIKE 'Bob\'s B-B-Q%'
```

For the AJAX Toolkit, escape the single quote literal character twice.

```java
SELECT ID from ACCOUNT WHERE Name LIKE 'Bob\\'s B-B-Q%'
```

