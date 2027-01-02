---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5429dc4facd77e03ac2dcf4e0b18844b4f1074b95c2ddb8598ed35e6495a4c8b
title: Digital Commerce Gateway (DCG) Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-digital-commerce-gatewaydcgoverview.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commerce-gatewaydcgoverview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30c287542d43b8df40a59d9920afe953a1785519e821f16a0a3e6c639816af92
products:
  - Industry Solutions
---
# Digital Commerce Gateway (DCG) Overview

The Digital Commerce Gateway provides communications and media companies additional scalability for peak traffic events, such as mobile device roll-out or pay-per-view specials.

**note:** The documentation in this section applies only to customers who have purchased the Digital Commerce Gateway license. The instructions provided don't work without the Digital Commerce Gateway license.

The Digital Commerce Gateway uses the Amazon API Gateway to provide additional scalability and a reduction in response times. Cacheable API calls are responded to from the API Gateway itself, reducing traffic to Salesforce, enabling peak traffic management, and providing consistent and fast API response times.

API cache misses are routed by the Digital Commerce Gateway to the Salesforce platform for execution, and responses, if cacheable, are cached on the on-platform API Caching layer and the Digital Commerce Gateway.  The Digital Commerce Gateway is hosted on the AWS cloud platform.
