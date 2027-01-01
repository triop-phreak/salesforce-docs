---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a19a04dd7df87e99e122f09da982049ff7a75ba3aee36fe3a8695638f29509a
title: Add Visualforce Pages to Secure and Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_add_visualforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_add_visualforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbb725cd5fd8994581a2ab6e307080e6762ccba229a4596d32b88cacd316348b
description: Enhance the functionality and security of your Salesforce environment by adding Visualforce pages. Create custom user interfaces tailored to your business that improve user experience and operational efficiency.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Add Visualforce Pages to Secure and Page Layouts

Enhance the functionality and security of your Salesforce environment by adding Visualforce pages. Create custom user interfaces tailored to your business that improve user experience and operational efficiency.

## Add Visualforce Pages to Secure

1. Navigate to Setup.
2. Search for Visualforce Pages.
3. Click **New**.
4. Name your page something relevant to the object.
5. Remove everything in the Visualforce Markup tab and replace it with one of these data options:
    - `<apex:page standardController="contact" showHeader="false" sidebar="false"><revcult:FieldHistoryExplorerComponent recordId="{!contact.Id}"/></apex:page>`
    - `<apex:page standardController="contact" showHeader="false" sidebar="false"><revcult:SecurityAccessExplorerComponent recordId="{!contact.Id}"/></apex:page>`

The Alerts section displays a subscriber count for each alert rule. Hover over the subscriber count for a specific alert rule to view the individual users and email addresses subscribed to it.

## Add Visualforce Pages to Page Layouts

1. Navigate to a record.
2. Add a Visualforce Page.
3. Click **Edit Layout**.
4. Select **Visualforce Pages**.
5. Drag the new Visualforce page on to the desired location in the page layout.