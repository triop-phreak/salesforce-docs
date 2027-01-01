---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04f7f6aff64f9c23245e9e916cc7f28873505e43e3d97f70bef9b5e92d38d09d
title: Dynamic SOQL and Secure Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_dynamic_soql_secure.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_dynamic_soql_secure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bc8b9502c131d9445510d172422a6ebaafc17977aed4840f554761ef617e508
description: Dynamic SOQL lets you create SOQL strings at run time within Apex, so you can build more flexible applications. This flexibility is useful in environments where queries are constructed dynamically based on user input or other run time conditions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Dynamic SOQL and Secure Platform Encryption

Dynamic SOQL lets you create SOQL strings at run time within Apex, so you can build more flexible applications. This flexibility is useful in environments where queries are constructed dynamically based on user input or other run time conditions.

Locating Dynamic SOQL within Salesforce

Search the code base for all references to:

- Database.query
- database.countQuery
- database.getquerylocator

Dynamic SOQL Analysis and the Shield Platform Encryption Analysis Engine

Due to the nature of Secure’s Platform Encryption Analysis engine, queries which are formed at runtime (Dynamic SOQL) cannot be analyzed and must be checked manually. Ensure the field is not used in a way that breaks the SOQL query. For each reference, check the query strings for:

- Aggregates &gt; MIN, MAX, etc.
- ORDER BY clauses
- GROUP BY clauses
- WHERE clauses
    - Fuzzy matching not supported for encryption (CONTAINS, LIKE, &gt;=, &lt;=, etc.,)
    - Exact matches are supported for determination encryption ONLY (=, !=, IN)

The result of any "All Clear" field that is referenced in the above changes that field result to "Blocked by Configuration". If the result of any existing "Blocked by Configuration" field is referenced above, the blocked reason is added to the items requiring remediation prior to field encryption.