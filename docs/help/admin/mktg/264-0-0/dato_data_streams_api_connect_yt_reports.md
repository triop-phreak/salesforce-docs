---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ce90c3a688806556518f7e79806864fc80bcde2db4992fbb329d95dba2056a8
title: YouTube Reports API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_yt_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_yt_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aec90efc78c4f73f1139290e61f1f03049a82145b3694d908c83c57446c914d
description: YouTube Reports
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# YouTube Reports API Connector

YouTube Reports

- Data Lagging: 1 day

## Prerequisites

- YouTube username and password
- Similar to YouTube Insights, the user should be a channel owner.

## Details

- To validate your data compare it to the relevant view in the YouTube Analytics platform. When in the YouTube analytics platform, to the left, under the 'Analytics' section, there are three tabs:
    - Traffic Sources
    - Demographics
    - Devices
- In the Devices tab, there are 2 views: 'Devices' 'Operating Systems'
    - 'Devices'
    - 'Operating Systems'
- Select the view that fits the report you’re validating.
- The Watch Time measurement is aggregated and displayed in minutes format.

## How to set up YouTube Reports

1. Choose the desired report from the list:
    - Traffic Sources - Includes viewing statistics based on the manner in which viewers reached your video content.
    - Device and Operating System - Includes viewing statistics based on viewers' operating systems and device types.
    - Viewer Demographics (Age + Gender) - Includes viewing statistics based on viewers' age group and gender.
    - Playback Locations - Provides statistics related to the type of page or application where video playbacks occurred.
    - User Activity - Provides user activity statistics related to a channel and its videos.
    - User Activity By Province - Provides user activity statistics for U.S. states and the District of Columbia.
    - Traffic Sources By Video - Includes viewing statistics based on the manner in which viewers reached your video content per video.
    - Viewer Demographics By Video - Includes viewing statistics based on viewers' age group and gender per video.
    - Device Type And Operating System By Video - Includes viewing statistics based on viewers' operating systems and device types per video.
    - Playback Locations By Video - Provides statistics related to the type of page or application where video playbacks occurred per video.
2. Select the Report Context - Video or Playlist. The report context determines the scope of the data. For instance, 'Playlist' will return data relevant to views made in the context of a playlist.
3. Select the Data Stream Type - The Traffic Sources report can be mapped using the Social Element Traffic Sources Data Stream Type. The Viewer Demographics and Device and OS reports include many to many entities, it’s advised that you map them using the Generic Data Stream Type.