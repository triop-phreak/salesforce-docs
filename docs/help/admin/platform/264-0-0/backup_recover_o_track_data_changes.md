---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2cd6e627fdaab6db63ed8ccb21f56f55b7f3a37ac2fce9b2fc5ae600f9795cf
title: Track Data Changes in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_track_data_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_track_data_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 654afabbdcafd7941ad8198b615b3350a9e048314f4f5b5ea94178f9c57d49fc
description: Start a Data Changes Tracker job to visualize Salesforce data changes captured in real time. See the number of record additions, changes, and deletions for all Salesforce objects or specific objects. Depending on the time range you specify, you can see how many changes occurred over minutes, hours, or days.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Track Data Changes in Backup & Recover for Salesforce

Start a Data Changes Tracker job to visualize Salesforce data changes captured in real time. See the number of record additions, changes, and deletions for all Salesforce objects or specific objects. Depending on the time range you specify, you can see how many changes occurred over minutes, hours, or days.

1. Go to the Data Changes Tracker tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The tab is available only if you have Continuous Data Protection (CDP) services.
2. Select the CDP Service to track changes on. Only CDP services are displayed.
3. Set the Date and Time Range:
    
    1. Start Date and Time: Defaults to minus a month plus 30 minutes.
    2. End Date and Time: Default to minus a month plus 60 minutes.
    
    Chart Granularity Based on Time Range:
    
    - Up to 6 hours: Displays changes in minutes.
    - 6 to 48 hours: Displays changes in hours.
    - Over 48 hours: Displays changes in days.
4. Select Objects to track:
    
    - All Objects
    - Specific Objects
5. Enter the User ID.
6. Click **Create**.
    
    A Data Changes Tracker job is run and you are redirected to the Jobs tab. Once the job is completed, an email is sent to the job requester.
    
    After your job finishes running, the results appear as an interactive bar chart based on your filters.
    
    - X-axis: Time
    - Y-axis: Number of change events
    
    Event Types Tracked:
    
    - Deleted: All the deleted events captured.
    - Changed: All the updates events captured.
    - Added: All the insert events captured.
    - Added and Changed: All the changes captured by Rest APIs.
7. Click to filter: Click an event type, for example Deleted, in the chart legend to toggle its visibility.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note For easier analysis, filter event types one at a time.
8. Hover for details: Hover over a bar to see the exact date and time and the number of events for that type.