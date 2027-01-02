---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3bfdef0813f7d2a64f7c7827e3f6dec2f8b948190ad86d7b6a7d3c25aed0bf26
title: Performance Tuning Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/tuning-guide.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/tuning-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2757281f494a0db12215cd389faaa61c6a4b4a8bfcdb8df2ea14d4979459ae09
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Performance Tuning Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To achieve optimal performance from your Mule applications, you must evaluate both the applications
themselves and the environment in which they run. Although Mule 4 is designed to tune itself, your
applications might exhibit performance issues due to their initial construction or dependencies.

Similarly, for on-premises installations, you might need to tune the environment itself so that your
Mule applications can take full advantage of it. Because many variables influence it, tuning the
performance of your application requires some trial and error.

You can simplify performance tuning by using documented best practices and testing your applications
in ideal test environments. The following recommendations come from the Development and Services
Engineering teams and benchmarking efforts by MuleSoft Performance Engineering.

## Performance Tuning Summary

Optimizing the performance of your Mule apps requires the following actions:

- Applying tuning recommendations at the application level  
  See [Performance Tuning Recommendations](https://docs.mulesoft.com/mule-runtime/latest/tuning-recommendations) for details.

- Considering tuning prerequisites and best practices before testing  
  See [Performance Test Validations](https://docs.mulesoft.com/mule-runtime/latest/tuning-test-validations) for details.

- Monitoring performance during testing to determine the resources required by the Mule runtime
  engine (Mule)  
  See [Performance Monitoring](https://docs.mulesoft.com/mule-runtime/latest/tuning-monitoring) for details.
