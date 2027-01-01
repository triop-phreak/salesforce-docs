---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ee0125d8338774dc1806e126e850d854f8b3302bf66dff2f86ff451117202f
title: Determine If an Object Can Trigger Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_jb_usable_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_jb_usable_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f962a1862a2eb3cfddd4ad0ead908a02d12dc1d52cdc3ce6075c5a742c41ebaa
description: Before you create an event-based journey, check that the object you want to use works. This test helps you identify available objects.
products:
  - Experiences
release: "264"
---
# Determine If an Object Can Trigger Journeys

Before you create an event-based journey, check that the object you want to use works. This test helps you identify available objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

1. In Journey Builder, create a journey.
2. Drag the **Salesforce Data Event** tile onto the canvas.
3. To configure the event, click the icon.
4. Select **Salesforce Data**.
5. In **Select an Object**, look for the object you’re interested in. If you don’t see an object, it can’t be used to trigger a journey.