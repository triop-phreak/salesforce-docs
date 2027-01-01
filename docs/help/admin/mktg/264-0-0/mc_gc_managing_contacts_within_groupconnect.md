---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902cd27fe70035c538e3dd7b4610b05584176ce73dc8c4f2d3eebcfd86cd728d
title: Add and Manage Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gc_managing_contacts_within_groupconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gc_managing_contacts_within_groupconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72913364e59b273014960046f73db143efb3867aa77479110497dc50e2ea55de
description: Use the Contacts feature in GroupConnect to view and interact with GroupConnect-related contact information for a contact. Use the contact information made available by Contacts to GroupConnect to better segment and target the correct audience for your messaging.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add and Manage Contacts

Use the Contacts feature in GroupConnect to view and interact with GroupConnect-related contact information for a contact. Use the contact information made available by Contacts to GroupConnect to better segment and target the correct audience for your messaging.

Contact Builder, an app external to GroupConnect, gives you greater control over the contact information available to GroupConnect. Use Contact Builder to determine which information GroupConnect can access and to manage the data relationships among your attribute groups and data extensions.

The Contacts feature uses system tables to store this information: the GroupConnect LINE Demographics table and the GroupConnect LINE Subscriptions table. The system tables also contain an automatically incremented identity column used for the primary key. Add more attributes for your contacts to include custom information for sending messages. The information in the system tables cannot be queried or exported.