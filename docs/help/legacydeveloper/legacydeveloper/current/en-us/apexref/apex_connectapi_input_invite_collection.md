---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 86e3d5d527fcd317209c37b6714233ee370cf9ac1aa40699c6fdec1c687ac18a
title: ConnectApi.InviteInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_invite_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_invite_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99e72e636fa7c14049999e3db56202096ed9024cc23b6fc00159eb04308815d8
description: An invitation.
---
# ConnectApi.InviteInput

An invitation.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| invitees | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of email addresses to send the invitation to. | Required | 39.0 |
| message | String | Message to include in the invitation. | Optional | 39.0 |