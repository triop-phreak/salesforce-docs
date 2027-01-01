---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aadf178fe8b9a890d27932404cf38495e10b899a4755420fc8c7a3d1a01a93a
title: OM Plus Data Event Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plus_data_event_streaming_242115.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plus_data_event_streaming_242115.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21f6f26bca58902b2f5b8b9833a97aa7aa673a59df2cefccbdc07622d53235d8
description: OM Plus can automatically send a list of events to a Kinesis data stream, where you use your own tools to consume the data (for example, load it into your data warehouse for analysis).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus Data Event Streaming

OM Plus can automatically send a list of events to a Kinesis data stream, where you use your own tools to consume the data (for example, load it into your data warehouse for analysis).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The data remains in the stream for 24 hours after it's published. After 24 hours, the data is removed from the stream, so you should make sure that your tools pick it up within that time.

The data stream shows changes to catalog records such as product specs, plan definition, order items, and so on. Those changes are published in near real-time.

**To set up Data Event Streaming, contact the Cloud Engineering team.** You'll just need to provide the relevant AWS account number and role.

The data in the stream differs depending on your setup, but here are some examples of the kind of data that you might expect:

## Sample Data for Order

```
{
    "Account Id": "0012x000004xuvq",
    "Modified": "2020-09-20 22:21:39.978+00",
    "Orchestration Plan": 77405618597879921,
    "Parent": 4412964684870431366,
    "_action": "insert",
    "First Version Order": 77405618597879914,
    "Created": "2020-09-20 22:21:39.978+00",
    "Name": "00001237",
    "Salesforce Id": "8012x000000mvqr",
    "Encryption Key Version": null,
    "Container": null,
    "State": "In Progress",
    "Object Type": "Order",
    "id": 77405618597879914,
    "Jeopardy Safety Interval Unit": "Seconds",
    "Package": null
}
```

## Sample Data for Sales Order Item

```
{
    "Action": "Add",
    "Modified": "2020-09-20 22:21:39.982+00",
    "Parent": 77405618597879914,
    "Downstream Are Ready For Activation": "true",
    "Asset Reference Id": "3ff25056-1d2f-c99f-c445-ca7c9c6855e3",
    "_action": "insert",
    "Bundle Order Item": 77405618597879915,
    "Created": "2020-09-20 22:21:39.982+00",
    "Name": "39667Source Product_1",
    "Salesforce Id": "8022x000000x3pz",
    "Container": null,
    "Logging Context": "8012x000000mvqr",
    "Is Changes Allowed": "true",
    "Condition Fields": "{"field":"action__c","value":"Add"}",
    "id": 77405618597879915,
    "Jeopardy Safety Interval Unit": "Seconds",
    "Order": 77405618597879914,
    "Jeopardy Safety Interval": "0",
    "Product Specification": 77405618597788698,
    "Sales Top Order Item": 77405618597879915,
    "Encryption Key Version": null,
    "Children Are Ready For Activation": "true",
    "Billing Account Id": "0012x000004xuvq",
    "State": "In Progress",
    "Characteristic Values": "{"39667TEXT_ATTRIBUTE1":"10"}",
    "Object Type": "Order Item",
    "Package": null,
    "Trackable": "false",
    "Line Number": "0002",
    "Service Account Id": "0012x000004xuvq"
}
```

## Sample Data for Decomposed Order Item

```
{
    "Action": "NoChange",
    "Order Item Number": "T00101386",
    "Modified": "2020-09-20 22:21:42.824+00",
    "Parent": 77405618597879934,
    "Downstream Are Ready For Activation": "true",
    "Asset Reference Id": "b5dbd30a-77c4-40c7-8106-2831e1785dfa",
    "_action": "insert",
    "Bundle Order Item": 77405618597879933,
    "Created": "2020-09-20 22:21:42.824+00",
    "Name": "39667Directory Listing Mobile",
    "Salesforce Id": null,
    "Container": null,
    "Is Downstream Order Item": "true",
    "Logging Context": "8012x000000mvqr",
    "Is Changes Allowed": "true",
    "id": 77405618597879935,
    "Associated OrchItems Are In Final State": "true",
    "Order": 77405618597879941,
    "Product Specification": 77405618597788677,
    "Asset/Inventory Item": 77405618597808143,
    "Encryption Key Version": null,
    "Children Are Ready For Activation": "true",
    "Billing Account Id": "0012x000004xuvq",
    "State": "In Progress",
    "Characteristic Values": "{}",
    "Object Type": "Order Item",
    "Package": null,
    "Trackable": "false",
    "Line Number": "0001.0001.0001",
    "Source Order Items": [
        77405618597879915,
        77405618597879917
    ],
    "Service Account Id": "0012x000004xuvq"
}
```