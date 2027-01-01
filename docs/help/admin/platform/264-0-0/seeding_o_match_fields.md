---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9e42fa419edae8222465541f816a42372d905ee5773c723feb6ead61868cfd3
title: Pair Salesforce Objects by Field Value with Field Matching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_match_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_match_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aeb83019161d776e16e037c7827b913aba33c7ecc0606c814b55729013af2e0
description: Use Field Matching to manually match source and destination objects by a field value instead of an ID. When you select a unique value, the Seeding application maps the source and target records to prevent duplicate values.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Pair Salesforce Objects by Field Value with Field Matching

Use Field Matching to manually match source and destination objects by a field value instead of an ID. When you select a unique value, the Seeding application maps the source and target records to prevent duplicate values.

The Field Matching option is only available for Nodes templates in a Salesforce data environment.

This option is needed for records inserted via a third party or manually. By default, Seeding matches records by their IDs and assumes that any existing records not seeded have similar IDs in production, as they were inserted through Sandbox Refresh.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note You can seed by field value for unique field only. To confirm if a field is unique, we recommend that you review Fields & Relationships, which is located under your Object Manager tab in Salesforce.

1. In the seeding template that displays in Template Builder tab, click the three dots.
    
    A drop-down menu opens.
2. Select Field Matching.
    
    The Field Matching window opens.
3. Click +Select object and field.
4. In the provided field pair, do the following:
    1. From the Select object drop-down, select an object. Seeding displays only the unique values for the selected field.
    2. From the Match to field drop-down, select the unique field to map your object to. You select only one field per object.
5. (optional) Click + to add another field pair, and then repeat step 4.
6. Click Save.
    
    The seeding template redisplays in the Template Builder tab.
7. In the tab, click Publish to save your Field Matching selections.