---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e4209fafd93caa9804a2501d313053884729d9852dc1d30eaf60a60139d5f1a
title: Measure Performance for Your Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_measuring_ept.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549d491ccf9c4d36fc391ccdc08e5a368cffa6a826c7c6f50f6bed8e5468eced
description: Set up your test org and test client, and accurately measure performance.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Measure Performance for Your Salesforce Org

Set up your test org and test client, and accurately measure performance.

A good testing strategy evaluates both performance and scalability. Performance refers to the speed and effectiveness of a system under a given workload within a given time frame. Scalability is the ability of a system to meet its response time or throughput objectives under increasing application and system processing demands. Make your implementation performant and scalable.

- **[Plan Your Performance Test and Identify Key Personas](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5)**  
    Create an accurate sandbox org and plan your test using key personas.
- **[Set Up and Run Performance Tests](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5)**  
    Create tests that evaluate your networks, key personas, and data loading.

#### See Also

- [Get Lightning Experience Adoption Insights with the Lightning Usage App](https://help.salesforce.com/s/articleView?id=xcloud.lex_lightning_usage_app.htm&release=264.0.0&type=5 "After moving users to Lightning Experience, make sure that they’re committed to working in the new interface. The Lightning Usage App lets you monitor adoption metrics, such as daily active users and the most visited pages in Lightning Experience. You can also track the number of your active licenses. These insights help you understand your users’ needs so that you can focus on the issues that really matter.")
- [Get Lightning Experience Adoption Insights from Custom Reports](https://help.salesforce.com/s/articleView?id=xcloud.lex_usage_reports.htm&release=264.0.0&type=5 "Lightning Usage App objects are available for custom reports. To build your own custom reports, first create a custom report type.")

## Plan Your Performance Test and Identify Key Personas

Create an accurate sandbox org and plan your test using key personas.

We recommend using a sandbox that is a full copy of your production org. Make sure that your sandbox’s data model is similar to production.

- Draw a system diagram to visualize current and future features, systems, and users that involve Salesforce. For each part of the system, estimate peak load levels, average load levels, and feature use. Consider user arrival rates, login rates, which pages are viewed, and page views per session. If available, any existing site data as a starting point.
- Calculate the throughput of your system in Requests per Second (RPS). RPS combines inbound XMLHttpRequests (XHRs) and API calls, both of which are supported by Event Monitoring. For help with accessing these metrics, see [Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).
- Estimate the size and shape of your data, including the number of accounts, users, feeds, groups, and other objects.
- In your sandbox org, include any complex relationships between your objects, role hierarchies, and sharing rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Sandbox and production orgs exist in different instances, have different hardware, and can differ in performance. These differences can be most noticeable in asynchronous processing and database caching. Don’t use sandbox performance as a benchmark for production performance. Likewise, don’t use production as a benchmark for sandbox performance.

After your sandbox org is set up, identify the key personas for your org and plan your tests around their page flows. Different personas have different data volumes and data visibility. Performance for a persona with a wide view of your org’s data, like the VP of Sales, can be different from users with more specialized roles. Use your key personas to build a site map and identify likely page flows for each persona.

## Set Up and Run Performance Tests

Create tests that evaluate your networks, key personas, and data loading.

Before measuring your org’s performance, measure your browser’s octane score and network latency using the same hardware and network conditions as your users. Resolve any performance issues before testing your org.

For each test, define the scope of your investigation, what components are involved in the test, and what metrics you want to measure. Run your performance test multiple times to eliminate variance. Run your tests at regular intervals, and take note of any changes in response times and throughput. Performance testing is an iterative process. Finding and solving issues uncovered by your tests can uncover more issues.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For step-by-step guidance on designing, executing, and analyzing performance tests, use Scale Test. For more information, see [Scale Test](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_overview.htm&type=5&language=en_US).

Salesforce measures performance in Experienced Page Time (EPT). You can measure EPT in four ways.

### Add an EPT counter to the header of your app

To add an EPT counter to the header of your app, use Lightning Component Debug Mode, or append `?eptVisible=1` to your URL.

```
https://MyDomainName.lightning.force.com/one/one.app?eptVisible=1
```

Lightning Component Debug Mode slows performance because it doesn’t minify code. Using `?eptVisible=1` has a smaller impact on performance.

### Use the Lightning Usage App to view page and browser performance

To measure EPT with the Lightning Usage App, select a tab in the Activity or Usage section on the left side of the page. You can view EPT by the browser used, or by page. Because the Lightning Usage App aggregates performance metrics, using the EPT counter can be better for measuring specific pages.

### Build a custom report using Lightning Usage App objects

To measure EPT with custom reports in the Lightning Usage App, create a report type using a Lightning Usage App object. After you create the report type, build the report using Report Builder. The Lightning Usage App objects aren’t available in your sandbox org and include:

- LightningUsageByAppTypeMetrics
- LightningUsageByBrowserMetrics
- LightningUsageByPageMetrics
- LightningUsageByFlexiPageMetrics

### Use the Event Monitoring Analytics App to monitor performance with event types

To measure EPT with the Event Monitoring Analytics App, use the prebuilt Lightning Performance dashboard. You can also use event types to monitor specific aspects of performance. Some useful event types include:

- Apex REST API
- Lightning Page View
- Lightning Error
- Lightning Interaction
- Lightning Performance

In addition to EPT, use browser developer tools to test network throttling, and use automation tools such as Selenium to test page flow performance. Write persona-based load generation scripts using tools such as LoadRunner or JMeter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

- In a single user performance test, you can look at a Lightning page with custom components. For that test, measure EPT, octane score, and network performance.
- In a large data volume test, you can look at a list view with many records and complex filters. For that test, focus on SOQL performance.
- When testing API performance, you can look at Account object updates using the SOAP API. For that test, measure request throughput and database time.

#### See Also

- [_Trailhead_: Measure Lightning Experience Performance and Experienced Page Time (EPT)](https://trailhead.salesforce.com/content/learn/modules/lightning-experience-performance-optimization/measure-lightning-experience-performance-and-experience-page-time-ept)
- [Event Monitoring Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave.htm&type=5&language=en_US)
- [Event Monitoring Analytics App Prebuilt Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_dashboards.htm&type=5&language=en_US)
- [_Developer Guide_: EventLogFile Supported Event Types](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_supportedeventtypes.htm)
- [_Developer Blog_: Open Sourcing Performance Metrics Gathering for Salesforce Platform](https://developer.salesforce.com/blogs/engineering/2013/11/open-sourcing-performance-metrics-gathering-for-salesforce-platform-kylie.html)