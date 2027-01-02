---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 251fe73e94f8bbb5341f288b16db92a8f27efc5d7171cb48fc5d66f61e8b0071
title: Performance Tuning Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.12/tuning-guide.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.12/tuning-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9372345851839058333a0de63907df1defef5aa9cd98ab88a1e2a92eef99de16
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.12"
latest: false
---
---
product: Mule Runtime
version: 4.12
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
  See [Performance Tuning Recommendations](https://docs.mulesoft.com/mule-runtime/4.12/tuning-recommendations) for details.

- Considering tuning prerequisites and best practices before testing  
  See [Performance Test Validations](https://docs.mulesoft.com/mule-runtime/4.12/tuning-test-validations) for details.

- Monitoring performance during testing to determine the resources required by the Mule runtime
  engine (Mule)  
  See [Performance Monitoring](https://docs.mulesoft.com/mule-runtime/4.12/tuning-monitoring) for details.
