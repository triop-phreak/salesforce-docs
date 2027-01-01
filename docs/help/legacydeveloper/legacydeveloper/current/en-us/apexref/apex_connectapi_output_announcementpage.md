---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ce563bea89ffeb52b32e5f2afc7a93cd81c5a59751541d6286f8f9baf3b0266b
title: ConnectApi.AnnouncementPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_announcementpage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_announcementpage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e20445142888f5813549b843121045014ec306f6120ca281e8560da9934a012b
description: A collection of announcements.
---
# ConnectApi.AnnouncementPage

A collection of announcements.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| announcements | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.Announcement](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_announcement.htm#apex_connectapi_output_announcement "An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.")\> | A collection of ConnectApi.Announcement objects. | 31.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 31.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 31.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 31.0 |