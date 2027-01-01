---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f817e23155df5280a335f75486f063a2dc0d6da227af5f88e5d04cf95f12aded
title: Apex Investigations FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apex_investigations_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apex_investigations_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3b9492076c61671a7b759521d061292e6fbc10ef4b4ac598d524f96fdef51cf
description: Get answers to common questions about Apex investigations in Scale Center.
products:
  - Cross Cloud
release: "264"
---
# Apex Investigations FAQ

Get answers to common questions about Apex investigations in Scale Center.

## What does Org Throttling Detection show?

Org Throttling Detection shows when your org experienced throttling due to high infrastructure usage. If throttling occurred, the report displays the reason for the throttle, start and end time, and the URI that was throttled.

## How do I understand Long-Running Apex Transactions?

Time spent for All Long-Running (> 5 s) Apex Transactions illustrates how time is distributed across various components for transactions exceeding 5 seconds. These components can include:

- Database calls
- Apex execution
- Workflow time
- Compile time
- Other implementation-specific transactions

## How are long-running transactions organized?

Scale Center organizes long-running transactions by combining entry point frequency and run time, sorting the list in descending order. The analysis focuses on outermost triggers. It groups data by the outermost trigger class and excludes internal triggers. For flow entry points, the object ID corresponds to the custom object executed within the flow, not the flow ID.

## What do the red highlights in transaction tables indicate?

The red highlighting in specific columns indicates the area where the most run time was spent within that particular transaction, including:

- Database time
- Apex execution time
- Workflow time
- Other relevant time components

## How do I provide feedback about this feature?

Click the **Thumbs Up** or **Thumbs Down** icon.

## How do I see the latest version of Apex investigations?

The latest version is provided by default. To see the older version, click **Switch back to the old version**. Then to go back to the latest version, click **Try the new version**.