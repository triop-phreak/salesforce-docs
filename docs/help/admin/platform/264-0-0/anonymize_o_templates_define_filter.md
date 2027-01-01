---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bcb4cc968081a383064e24328bd10b9be1397c71351bcc70bcd04c57a4d1626
title: Define or Delete Object Record Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_define_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_define_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db81073222c67508e05bd1edacb1c5f8acf27e6d0d7f0fad002fea9c0c7f4eb
description: Create or delete object records filters with an anonymization template in Edit mode.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Define or Delete Object Record Filters

Create or delete object records filters with an anonymization template in Edit mode.

Anonymization processing logically evaluates filters in order of their appearance in the Filters dialog (from \[top AND across\] then successively OR’d to \[bottom AND across\]).

Make sure that the anonymization template is in Edit mode by verifying that the enabled Save button has replaced the Edit button. If not, click Edit.

1. With an anonymization template in Edit mode, select or hover over an object from the Anonymized objects panel.
2. Click the object's three dots to open the menu.
3. From the displayed context menu, click Filter. The Filters dialog opens.
4. In the Filter records by fields area of the dialog, add or define conditional, filter statements:![Define the filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/anonymization_o_filters.png)
    
    The Filter records by fields area provides the following buttons for defining or deleting filters:
    
    1. Click + Add filter or click Add OR to define an initial filter statement
    2. Select + (1) to define each additional filter statement to an existing filter statement thereby creating a compound filter statement
    3. Click Add OR (2) to define a multiple complex filter
    4. Select a filter statement’s Bin (3) button to delete that specific statement
    5. Click the X in the OR X (4) button of a filter (appears immediately above the filter) to delete the entire filter
    6. Click the Clear All (5) button to delete all the filters that are defined for filtering the fields of the object’s records
5. Click Save to save the updates of the current Filters dialog session, or click Cancel to cancel (NOT save) the updates of the current Filters dialog session