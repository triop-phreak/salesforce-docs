---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 677cca38f5da453519afd1c1ab7c865abf52ac95df409e73aa9df0f0f92927f3
title: Improved Log Handling for Einstein Search Dictionaries and Einstein Predictive Sort
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_improved_einstein_log_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improved_einstein_log_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e025f92c7617e2292774cd80045394940b1b12b187abea54a7052acfb15bacb7
description: The error handling for Einstein Search Dictionaries and Einstein Predictive Sort log files no longer creates log errors when an updated dataset isn’t available.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improved Log Handling for Einstein Search Dictionaries and Einstein Predictive Sort

The error handling for Einstein Search Dictionaries and Einstein Predictive Sort log files no longer creates log errors when an updated dataset isn’t available.

How: If you use Einstein Search Dictionaries or Einstein Predictive Sort, verify the Region setting in your staging instance. In **Business Manager** | **Administration** | **Operations** | **Einstein Status Dashboard** | **site**, set the Region to one of the following:

- Americas
- APAC
- EU