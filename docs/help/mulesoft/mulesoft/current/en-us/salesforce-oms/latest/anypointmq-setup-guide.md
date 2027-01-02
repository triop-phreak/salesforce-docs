---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f1ca130f02d3847a80361e8d916b7ff86e93ef2ff2b3b80854c44a3982f33219
title: Anypoint MQ Setup Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-oms/latest/anypointmq-setup-guide.md
canonical_url: https://docs.mulesoft.com/salesforce-oms/latest/anypointmq-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 07a29fab0e8d00392c28bd2cf8420b78929a465729f9bebb2ec5a25f5d4c491b
description: MuleSoft Documentation Site
products:
  - Salesforce OMS
release: "1.1"
latest: true
---
---
product: Salesforce OMS
version: 1.1
is-latest-version: true
---

# Anypoint MQ Setup Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To create the Anypoint MQ destinations that are required by the MuleSoft Accelerator for Salesforce
OMS components, use the `Anypoint-MQ-Configuration` Postman collection in the
[Accelerator B2B Common Resources](https://anypoint.mulesoft.com/exchange/org.mule.examples/accel-b2b-common-resources-src/)
project.

## Environment Settings

Create the `dev` environment by using the template in the
[Accelerator B2B Common Resources](https://anypoint.mulesoft.com/exchange/org.mule.examples/accel-b2b-common-resources-src/)
project and importing it into your Postman workspace. Assign the values that reflect your target
Anypoint Platform org before running the requests.

## Run the Collection

The collection defines the variables that you must override prior to running requests. The
collection is organized into separate folders, which you must execute in the following order:

1.  Authorization

2.  Client-Management - This variable is optional.

3.  Queue-Management

4.  Exchange-Management

Run requests in the Verification folder to validate the results of the previous operations. You can
also run the requests in the Deletions folder to clean up objects created by the collection.

## Verify Destinations

Successful execution of the collection creates the following Anypoint MQ destinations:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Queue Name</th><th>Bound to Exchange</th><th>Dead Letter Queue Name</th></tr></thead><tbody><tr><td><p>accel-b2b-orders-update-queue</p></td><td><p>accel-oms-update-exchange</p></td><td><p>accel-b2b-orders-update-dl-queue</p></td></tr><tr><td><p>accel-oms-exception-queue</p></td><td></td><td></td></tr><tr><td><p>accel-retail-update-queue</p></td><td><p>accel-retail-update-exchange</p></td><td><p>accel-retail-exception-dl-queue</p></td></tr><tr><td><p>accel-shipping-update-queue</p></td><td><p>accel-shipping-update-exchange</p></td><td><p>accel-shipping-exception-dl-queue</p></td></tr></tbody></table>

## See Also

- [Prerequisites](https://docs.mulesoft.com/salesforce-oms/latest/prerequisites)

- [MuleSoft Accelerator for Salesforce OMS](https://docs.mulesoft.com/salesforce-oms/latest/)
