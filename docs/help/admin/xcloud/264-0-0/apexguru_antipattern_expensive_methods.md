---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05a03e38dd623e4c5489f80ac39bab51e711fdb723034ccef9385b3b07dd48e6
title: "ApexGuru Antipattern: Expensive Methods"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_expensive_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_expensive_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8417f41ec2b360a52d7583dbd3ed0ac2a0388f1d4391158f03b2acc538a325b3
description: Hot methods that consume over 5% of CPU time can cause performance bottlenecks, breach governor limits, and decrease system performance. Expensive methods consume more than 2% but less than 5% of CPU time. Critically expensive methods consume more than 5% of CPU time. To reduce CPU consumption, refactor expensive methods.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: Expensive Methods

Hot methods that consume over 5% of CPU time can cause performance bottlenecks, breach governor limits, and decrease system performance. Expensive methods consume more than 2% but less than 5% of CPU time. Critically expensive methods consume more than 5% of CPU time. To reduce CPU consumption, refactor expensive methods.

## Scope

Detection only