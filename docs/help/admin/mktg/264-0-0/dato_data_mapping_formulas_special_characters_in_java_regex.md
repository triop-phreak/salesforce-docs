---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a42ad41f6ae5bcf79391c68b81aaa7a909adbe22f23318cce5ae7ad6340fd822
title: Using Special Characters in Java Regular Expressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_formulas_special_characters_in_java_regex.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_formulas_special_characters_in_java_regex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89eb1e438c7dd41538a928dc6edaafe2cf8752ff58d27fdef9b680a8052e5b43
description: In Marketing Cloud Intelligence, you can use the Java Regular Expression (RegEx) API to search for and modify text strings, for example, in a mapping formula or a calculated dimension. RegEx API uses special characters called metacharacters. A metacharacter is a character that has a special meaning during pattern processing. You can use a metacharacter as a regular character by escaping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Using Special Characters in Java Regular Expressions

In Marketing Cloud Intelligence, you can use the Java Regular Expression (RegEx) API to search for and modify text strings, for example, in a mapping formula or a calculated dimension. RegEx API uses special characters called metacharacters. A metacharacter is a character that has a special meaning during pattern processing. You can use a metacharacter as a regular character by escaping.

- **[Escape a Metacharacter](https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_formulas_escape_metacharacter.htm&release=264.0.0&type=5)**  
    To use the literal meaning of a Java RegEx metacharacter in a regular expression, you must cancel the metacharacter, which is called escaping. You can escape a metacharacter in two ways.