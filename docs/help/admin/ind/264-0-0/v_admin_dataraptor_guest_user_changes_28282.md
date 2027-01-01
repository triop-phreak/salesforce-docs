---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4d4477309e30e862623f1126ada1272b861456692274a9a8e0bb7058771aaf1
title: Data Mapper Guest User Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_dataraptor_guest_user_changes_28282.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_dataraptor_guest_user_changes_28282.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7573e7c1c64481a4e91c166f33ef4e8ace12d5fee9cc2dbcb3cfa2240190239
description: Extract Data Mapper only work with a guest user if the record has been shared with the guest user. If you need to read a record that is not shared with the guest user, you must write custom Apex to run in system mode (without sharing).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Data Mapper Guest User Changes

Extract Data Mapper only work with a guest user if the record has been shared with the guest user. If you need to read a record that is not shared with the guest user, you must write custom Apex to run in system mode (without sharing).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not share all records with guest users until you read the considerations in Guest User Technical Details and decide when and why to share them.

A Load Data Mapper only works with a guest user if the record has been shared with the guest user and if the guest user created it. (The record is created by but not owned by the guest user.) If you need to update a record that wasn’t created by the guest user and it’s not shared with the guest user, you must write custom Apex to run in system mode (without sharing).

CRUD operations still apply to both Data Mapper types (Extract and Load).

Transform Data Mapper are not affected by the guest user changes as it doesn’t access the database.