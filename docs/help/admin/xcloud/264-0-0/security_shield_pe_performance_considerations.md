---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6123956036b9e827b61e37acaff37f861a7259f916c2def5d143c3374abcaf
title: Performance Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_performance_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_performance_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 288ff0ad4a4e3a5e835a81a24b8199539c86ee84bfe6316028f15553b79fe7fc
description: Encrypting data with Shield Platform Encryption has minimal impact on the day-to-day performance of Salesforce for users. Salesforce recommends testing Shield Platform Encryption in a full copy sandbox under real-world conditions before enabling it in a production org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Performance Considerations

Encrypting data with Shield Platform Encryption has minimal impact on the day-to-day performance of Salesforce for users. Salesforce recommends testing Shield Platform Encryption in a full copy sandbox under real-world conditions before enabling it in a production org.

Unnecessarily encrypting field data can impact functionality and performance, so it is a best practice to encrypt only the fields that are required to meet regulatory, security, and compliance needs. Encrypting a field can also impose limits on the values you store in it, particularly for longer fields or those with non-ASCII values. Queries against fields with case-insensitive deterministic encryption can perform poorly with large tables, so custom indexes are recommended for optimal query performance.

#### See Also

- [Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&language=en_US)