---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee47d3db9f09887c8b8c82063b2225f8c74593a489fba8e361a5bbd7741d0693
title: Clean Rooms Privacy and Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_privacy_security_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_privacy_security_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d232fce4d68909a8f3646d140e3e499973e816b59320dbc8f920fe5735b89d8d
description: Data Cloud clean rooms use robust privacy and security measures to keep your data secure. To collaborate, both parties must agree to the terms and conditions. All sensitive data must be encrypted with the SHA256 hashing algorithm before it enters the clean room. Hashing helps protect user identities and reduces risks if the data environment were ever compromised.
products:
  - Data 360
release: "264"
---
# Clean Rooms Privacy and Security

Data Cloud clean rooms use robust privacy and security measures to keep your data secure. To collaborate, both parties must agree to the terms and conditions. All sensitive data must be encrypted with the SHA256 hashing algorithm before it enters the clean room. Hashing helps protect user identities and reduces risks if the data environment were ever compromised.

Query results are aggregated, so no individual data is released. To prevent the reidentification of individuals or exposure of sensitive information within small groups, query results must contain a minimum number of records. Because running repeated queries on the same data can reveal specific and identifiable details about individuals, you can’t run more than 100 queries in a 24-hour period.

Query logs record all data access, queries, and activities performed within the clean room. The logs are stored in the Audit log DMO, and both parties have access to them.