---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f5713cba5cc99f8079571fe254c07472421dbbfccbde13f231b59c4b1e61058
title: Scale Test’s Limits and Suggested Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_view_limits_and_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_view_limits_and_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11739030701320406179c560b113fd604dcde9d28bae8d9d7753838d9bddeb7a
description: Review the technical limitations and recommended usage guidelines for Scale Test.
products:
  - Cross Cloud
release: "264"
---
# Scale Test’s Limits and Suggested Usage

Review the technical limitations and recommended usage guidelines for Scale Test.

## Limitations

- The Scale Test environment isn’t an exact replica of your production org but rather a production-like configuration to the best of Salesforce capabilities.
- Features are active only after the purchase of a Scale Test license. The Restricted Product Approver (RPA) process includes a certain number of days for lead time.
- After your first visit to Scale Test, you’re automatically opted in to telemetry data collection. We use this data to provide scale test and execution insights. It takes two or three days after your first visit to populate.
- The first time you use Load Generation, setup can take more than two weeks.
- All communications about Scale Test booking are in the app or from the account team.
- The instance isn’t an isolated setting. Other customers in the instance perform low or medium-scale activities.
- You can only book scale test days in the same sandbox where you intend to test.
- The Requests per Second (RPS) you enter when booking a test slot must match your actual test stats.

## Test Preparation and Data Setup

- **User identity distribution**: Avoid running high thread counts against a small number of user identities. Distribute threads across multiple distinct users to reflect real-world load patterns.
- **Deduplication and service constraints**: Review how environment-specific services such as deduplication behave during high-volume tests.
- **Pre-flight validation**: Run low-concurrency trial runs with unique datasets to validate test journeys before scaling to peak load.
- **Data-driven execution and dataset sizing**: Scale Test doesn't mock data or automatically generate datasets. Your test script drives all load and dataset requirements based on the files you provide. To avoid stalls from deduplication services, validations, or integrations, size your dataset for your target concurrency. Use a minimum ratio of one unique record per concurrent thread.

## Capacity Evaluations

- You can request a Capacity Evaluation from your account team to make sure that you have the right environment for your updates.
- If you've run a scale test, including those results in your request is especially useful.

## Key Event Management for Signature Support Customers

- While not required, we recommend that our Signature support customers request a Customer Peak Readiness (CPR) review at least 3 months before their peak date.
- A CPR review triggers the Key Event Management (KEM) engagement. This response prepares customers in need of more support during their single most important event of the year.
- Conduct your scale test and share the results with KEM at least 2 weeks before your peak date.