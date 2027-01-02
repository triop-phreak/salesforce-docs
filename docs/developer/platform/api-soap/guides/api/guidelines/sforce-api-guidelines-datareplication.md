---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9090674a41a3cb50fd485b2ee1dd2f0d0e809c5e8f3b0c4d477a3eb227cc4d58
title: Data Replication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/sforce-api-guidelines-datareplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-guidelines-datareplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a2ab6416635f586e9dad5f62132d3eab0ea5aa0611c2c84697a3c8d42f7055a
products:
  - Salesforce Platform
---

# Data Replication

The API supports data replication, which allows you to store and maintain an external, separate copy of your organization’s pertinent Salesforce data for specialized uses, such as data warehousing, data mining, custom reporting, analytics, and integration with other applications. Data replication provides you with local control and the ability to run large or ad hoc analytical queries across the entire data set without transmitting all that data across the network.

**note:** To get real-time notifications of Salesforce record changes, use Change Data Capture instead. By subscribing to a Change Data Capture channel, you receive a stream of change event messages for record changes, including insertions, updates, deletions, and undeletions. With Change Data Capture, you get broad access to data and can perform updates in your target store using transaction boundaries. Change Data Capture provides a versioned event schema and retains change events temporarily for later retrieval. For more information, see the [Change Data Capture Basics Trailhead module](https://trailhead.salesforce.com/en/content/learn/modules/change-data-capture), or for a complete reference, see the [Change Data Capture Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_what.htm).

Use the topics in this section to better understand the best practices for data replication.

1.  [API Calls for Data Replication](https://developer.salesforce.com/docs/platform/api/guide/calls-for-data-replication.md)

2.  [Scope of Data Replication](https://developer.salesforce.com/docs/platform/api/guide/scope-of-data-replication.md)

3.  [Data Replication Steps](https://developer.salesforce.com/docs/platform/api/guide/data-replication-steps.md)

4.  [Object-Specific Requirements for Data Replication](https://developer.salesforce.com/docs/platform/api/guide/object-specific-requirements-for-data-replication.md)

5.  [Polling for Changes](https://developer.salesforce.com/docs/platform/api/guide/polling-for-changes.md)

6.  [Checking for Structural Changes in the Object](https://developer.salesforce.com/docs/platform/api/guide/checking-for-structural-changes-in-the-object.md)
