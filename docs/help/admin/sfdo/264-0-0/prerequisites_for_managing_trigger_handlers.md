---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81ad54d3c2ba0d1532455312eb2c4a6b02821ac72f52088eb5e7877bcb4a2fb6
title: Prerequisites for Managing Trigger Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/prerequisites_for_managing_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.prerequisites_for_managing_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097f92c63b5aecfc61541e09aecd6c18f96b7266188187d5d05bee06ddd98540
description: Before you can manage Trigger Handlers, make sure they are set up correctly in your org and are ready to use.
products:
  - Education Cloud
release: "264"
---
# Prerequisites for Managing Trigger Handlers

Before you can manage Trigger Handlers, make sure they are set up correctly in your org and are ready to use.

- Enable Administrator Access to Trigger Handler Fields
- Verify Fields on Trigger Handler Layout

## Enable Administrator Access to Trigger Handler Fields

Confirm that the System Administrator profile has Read and Edit access to all Trigger Handler fields. (If you're not sure how to adjust access to fields, read [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/articleview?id=users_profiles_fls.htm&type=5) in the Salesforce Help.)

- Active
- Asynchronous
- Class
- Filter Field
- Filter Value
- Load Order
- Object
- Owned by Namespace
- Trigger Action
- Trigger Handler Name
- User Managed
- Usernames to Exclude

## Verify Fields on Trigger Handler Layout

Confirm that all the Trigger Handler fields are present on the Trigger Handler Layout. (If you're not sure how to adjust page layouts, read [Page Layouts](https://help.salesforce.com/articleview?id=customize_layout.htm&type=5) in the Salesforce Help.)