---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 345ca61c7747f1eb965538a6e2fb6785b0b693fc1994ed440d7845ea897f8bda
title: Get Better Predictability of Your Service Profile Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_8_service_profile_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_8_service_profile_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f47d0378441e9e48c6357d061bcb4a51dab881522090ac6fbfc691cfc29a4e5
description: Previously, when you imported a service profile with a circuit breaker turned on but no call or interval values set, the values were set to 120 calls and 20000 milliseconds by default. Now both values are set to 0 by default.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get Better Predictability of Your Service Profile Import

Previously, when you imported a service profile with a circuit breaker turned on but no call or interval values set, the values were set to 120 calls and 20000 milliseconds by default. Now both values are set to 0 by default.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and then select **Administration** | **Operations** | **Import & Export** | **Services**. Import your services.

#### See Also

- [Services in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_services.htm&language=en_US)