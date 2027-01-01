---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24b2b6508ccdeea65f28225ef76be3a01249361fe94245be7d91de4065f388a9
title: Regular Performance Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_test_for_performance_regularly.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_test_for_performance_regularly.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30e484b1b3112fbed9cd75ce26823103c8b7c9d688d88ea80527a2608aeb17af
description: Create and run performance tests regularly to check for issues that could affect your org’s performance, availability, and overall health.
products:
  - Cross Cloud
release: "264"
---
# Regular Performance Testing

Create and run performance tests regularly to check for issues that could affect your org’s performance, availability, and overall health.

With growth comes complexity, and the more complex your Salesforce solution gets, the more likely it’s prone to inefficiencies. Create and run performance tests regularly to check for major issues that could impact your org’s performance, availability, and overall health.

## Identify Critical Availability Use Cases and Metrics

Before testing, identify metrics to measure, such as user experience metrics like Experienced Page Time and Average Page Time on certain pages, and server metrics that account for the performance of server-side processes. Create a test plan with scenarios to measure identified performance metrics, and then alert Salesforce before testing to ensure the most accurate results.

## Measure and Establish Performance Benchmarks

Run performance tests in a sandbox regularly to establish baseline metrics and check for major issues that could impact your production org’s health and availability. Sandbox performance metrics can differ from your production environment. However, after the sandbox’s baseline metrics are established, you can still identify potential performance issues by testing your changes and comparing the results to the baseline stats.

#### See Also

- [Measure Performance for Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&type=5&language=en_US)
- [_Knowledge Article_: Performance Test FAQs](https://help.salesforce.com/s/articleView?id=000387059&type=1&language=en_US)
- [_Blog_: Introduction to Performance Testing](https://developer.salesforce.com/blogs/2020/09/introduction-to-performance-testing)
- [_Blog_: Performance Testing on the Lightning Platform](https://developer.salesforce.com/blogs/2020/09/performance-testing-on-the-lightning-platform)