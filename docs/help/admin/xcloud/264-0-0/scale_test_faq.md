---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a0ab3113efe4a9d0d68d2cbebdd35e810e58be21476f600e56690257f67cf8c
title: Scale Test FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de8414491819c9f46681187f3fb3c1e7811f791d93dd6555a14ea6eea0781d95
description: Get answers to common questions about using Scale Test.
products:
  - Cross Cloud
release: "264"
---
# Scale Test FAQ

Get answers to common questions about using Scale Test.

## What is Scale Test and how does it differ from traditional performance testing tools?

Scale Test is a tool designed exclusively for Salesforce that enhances your sandbox infrastructure to a production-scale configuration, allowing you to test the performance of your Salesforce org under heavy load. Unlike traditional tools like JMeter or LoadRunner, which only generate load against existing environments, Scale Test actually scales your sandbox to a production-like configuration.

## Which Salesforce clouds does Scale Test support?

Scale Test fully supports clouds that run entirely on the Salesforce core platform, including Sales Cloud, Service Cloud, Experience Cloud, Revenue Cloud, and B2B Commerce. Clouds that run partially on the core platform, such as Health Cloud, Marketing Cloud, Energy & Utilities Cloud, Communications Cloud, Media Cloud, and other industry clouds, are supported for the portions of their implementation that are built on the core platform.

## Which types of performance tests does Scale Test support?

Scale Test supports all major performance tests, including load, stress, endurance, and spike testing. The tool handles up to 26,000 Transactions Per Second (TPS) in Hyperforce environments and scales beyond 4,500 Requests Per Second (RPS) based on customer requirements.

## How do I get access to Scale Test features?

The Scale Test app is visible to System Administrators by default. To give non-admin users access, a system admin assigns them to either the `ScaleTestingServiceStandardUserPS` permission set (basic access without Test Scheduler) or the `ScaleTestingServiceAdvancedUserPS` permission set (full access). Also, see [Match production and sandbox licenses without a sandbox refresh](https://help.salesforce.com/s/articleView?id=000386961&type=1&language=en_US).

## How do I open Scale Test?

Scale Test is available from the App Launcher. Click the grid icon in the top left, enter Scale Test in the search box, and select **Scale Test**. Use the app tabs to plan tests, run trial runs, book test days, manage workloads, and view results.

## How far in advance do I need to book a scale test?

New bookings require at least two weeks of notice. Cancellations require at least one week of notice.

## How is Scale Test licensed and booked?

Scale Test is a standalone SKU priced per day, with each day providing 24 hours of enhanced, production-like sandbox infrastructure. A Scale Test day begins at 00:00 and ends at 23:59 local organization time, as configured in your Setup. Choose a point of contact with access to the Scale Test features. That person receives email reminders and in-app notifications about upcoming activities.

## Why are there unavailable scale test days on my calendar?

Another customer in your instance could be testing on those days, or they were blocked for internal reasons.

## How quickly can I set up and run my first performance test?

Scale Test simplifies the setup process, allowing developers and architects to schedule tests in minutes. It includes a Script Recorder for recording user journeys that auto-generates Playwright TypeScript scripts, making it easier to test Lightning components without extensive customization.

## How does Scale Test simulate real-world user interactions?

Scale Test offers a Script Recorder for UI journey recording and supports both Playwright (frontend) and JMeter (API-heavy) workloads. It also includes AI-powered script healing to fix common script issues and build complex workloads.

## How do I calculate my Requests Per Second (RPS)?

Calculate your target RPS from the Trial Runs page. Select a trial run date and time, then enter a scaling factor. The formula is: target RPS = base RPS × scaling factor ÷ 100%. To get your base RPS, visit the Org Performance page in Scale Center, view the Request Volume/10 min graph, and divide by 600. If you don’t have production volume, run a trial first with 10–20 users and use those results.

## Which performance metrics and reports are available?

Scale Test provides live client-side metrics and can differentiate between Lightning rendering and Salesforce backend performance. It includes a Test Plan Creation report that identifies scale hotspots, live observability with metrics, logs, errors, and screenshots, and integration with Scale Center for detailed investigations.

## How long is my test data retained?

You can retrieve Test Plan Creation reports from the last 30 days and trial run results from the last 15 days.

## Does Scale Test impact org performance or access my data?

No, the logs collected by Scale Test have no impact on your org’s performance. Scale Test only accesses observability data collected from execution and doesn’t access your data.

## What should I do if my sandbox is refreshed or deleted?

If you refresh or delete a sandbox, you must cancel any booked Scale Test days to avoid being charged. Cancellations require at least one week of notice. If the test environment upgrade validation fails for a particular scale test day, you can request an additional test from your Salesforce account executive. Bookings are for a specific 24-hour window and can’t be extended. You must adhere to the confirmed schedule. If you test beyond that, Salesforce reserves the right to stop your test.

## Can minor sandbox releases impact scale tests?

Yes, minor sandbox releases are normal and can occur during scale tests. We can’t prevent them, but you can run your test again to mitigate the impact, especially for standard 24-hour tests. To help us investigate performance issues, provide the request duration, normal response times, and details about the affected requests.

## What happens if I exceed my booked RPS or if Salesforce cancels my test?

You must provide your expected maximum RPS when booking your test. If you test beyond that, or if your test causes issues in the overall instance, Salesforce reserves the right to stop it. If Salesforce cancels your test day, you receive at least 12 hours of notice, won’t be charged for that day, and can book the next available slot. Contact your account executive.