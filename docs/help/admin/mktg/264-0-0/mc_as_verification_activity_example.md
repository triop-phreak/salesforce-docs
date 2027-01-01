---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94cabb5df9c98b2e8599793655c236ed44342a55de6c977c7978f7616a695461
title: Verification Activity Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_verification_activity_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_verification_activity_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bc45f050cbd9616031f1b1a1a7a5c42be2ae76901d2e40f78b30407979c7444
description: This example shows how to verify the data your automation uses in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Verification Activity Example

This example shows how to verify the data your automation uses in Automation Studio.

Use the verification activity to avoid unintended outcomes in an automation by monitoring a data extension used in the automation for an unexpected record count.

In this example, a marketer for Northern Trails Outfitters (NTO) has an automation that runs daily. The automation imports a file from NTO’s e-commerce system, queries the data imported to produce an audience segment, and then sends a message. Occasionally, the file provided from the e-commerce system is incomplete, resulting in an unexpectedly low audience segment and send count. The marketer uses a verification activity to catch these scenarios and course-correct before the segmentation and send occur.

To achieve this result, the marketer follows these steps.

1. A verification activity is dragged into the workflow between the step with the Data Copy or Import activity and the step with the SQL Query activity.
2. The marketer sets the verification activity to monitor the Import's destination data extension. If the import into the data extension results in a record count that is less than 500, the activity stops the automation and sends the marketer an email notification.
3. When this unexpected scenario occurs, the automation stops before the segmentation occurs and prevents the message from being sent to the incorrect audience. The marketer can promptly act to correct the file and rerun the automation as intended.
    
    ![The Verification activity is used to monitor, stop, and notify.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Example_conditions.png)