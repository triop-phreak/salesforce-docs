---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39398c31cae5908b5868fa6d218c7a707ddac6af45599e517f5714c1ddc37e1f
title: Data Storage, Retention, and Deletion in Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_storage_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_storage_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cafa42960cb1e1efb5a53bc1332ca72ee5e6b5b3b30b9461cad3085e73574fb4
description: Salesforce retains data that is captured, synced, or recorded with Momentum. All data captured and stored using Momentum counts against your org’s total data storage allocation. Different data types, however, are stored and managed in different locations.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Data Storage, Retention, and Deletion in Momentum

Salesforce retains data that is captured, synced, or recorded with Momentum. All data captured and stored using Momentum counts against your org’s total data storage allocation. Different data types, however, are stored and managed in different locations.

Video provider refers to data collected via the video call provider connected to your Salesforce org via your Momentum setup, such as Google Meet or Zoom. Notetaker refers to Momentum Notetaker, which can function as either the primary or backup recording method to a native video provider recording.

## Video Call Recording and Transcript Storage

Video call recordings and transcripts ingestion, processing, and permanent storage locations are different based on whether the data was captured using the connected account video provider or using Notetaker.

   
| Video Call Data | Ingestion Location | Processing Location | Storage Location |
| --- | --- | --- | --- |
| Recording from video provider | AP Hyperforce | AP Hyperforce | Data 360 |
| Transcript from video provider | AP Hyperforce | AP Hyperforce | Data 360 |
| Recordings from Notetaker | AP Hyperforce | AP Hyperforce | Data 360; temporary on Notetaker\* |
| Transcripts from Notetaker | AP Hyperforce | AP Hyperforce | Data 360; temporary on Notetaker\* |
| Insights | Salesforce Platform | Fetched from transcripts in Data 360 via the Salesforce Platform LLM gateway | Salesforce Platform |
| Smart Clips | AP Hyperforce | AWS Clipper Service | Data 360 and Slack; temporary on AWS S3 |

\*Transcripts and recordings made with Notetaker are temporarily stored for up to 30 days on the subprocessor before they’re transferred for storage in Data 360.

## Data Derived from Video Call Recording and Transcript Storage

Momentum processes raw video call recordings and transcripts, and creates secondary data types that are used in or available through Salesforce call capture product features. This derived data can be created by different services in more than one location. Salesforce Platform operations, such as triggers and validation rules, can run on derived data types except for Call Recordings.

  
| Derived Video Call Data | Description | Created By |
| --- | --- | --- |
| Call Structure | [VideoCallRecordingStructure object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallrecordingstructure.htm); a JSON file that describes when a meeting attendee spoke in a meeting | Salesforce Platform |
| Generative Insight | [VideoCallInsight object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallinsight.htm); AI-created observations or summaries created from calls, which appear on the record home and highlight key topics, customer sentiment, next steps, and other information from a call transcript. | Salesforce Platform and Salesforce LLM Gateway |
| Call Recording | The raw file of the recording, typically an mp4 | Video Provider or Notetaker |
| Transcript | A written transcript of the recorded call | Video Provider or Notetaker |
| VideoCall records | A [Salesforce object VideoCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocall.htm) record representing a video call | AP Hyperforce and Salesforce Platform |

## Email and Calendar Data Storage

It’s possible for Activity Platform Hyperforce infrastructure to temporarily store and process email data for up to 30 days. This temporary storage doesn’t count against your storage allocation. After the initial processing period, email is stored to your associated Salesforce instance as Task and EmailMessage records, which count against your allocation.

Calendar events are stored on Activity Platform Hyperforce infrastructure as Event records are subject to storage allocation.

Storage consumption can grow depending on your number of users, email frequency, and the retention period you configure for your org. To manage storage growth, regularly export or delete older activity data using public APIs or consider alternative archiving solutions. [Learn more on Trailhead about Data Management and Export](https://trailhead.salesforce.com/content/learn/modules/lex_implementation_data_management/lex_implementation_data_export).

Captured data doesn’t include event or email data that’s excluded by your Momentum configuration or a user’s personal exclusions. Internal emails, private events, and event attachments are excluded from Momentum data capture by default. Learn more about [excluding data from capture in Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_exclude_data.htm&release=264.0.0&type=5 "Control what Momentum captures, syncs, and records. An exclusion applies to all Momentum configurations and users. Excluded data isn’t added to the activity timeline of related Salesforce records, and excluded events don’t sync between Salesforce and the connected calendar account. Adding exclusions doesn’t remove previously stored data. Exclusions only filter incoming data after you save an exclusion value to your settings. Users can add more addresses to their own excluded addresses lists in their personal settings.").

   
| Captured Data | Description | Usage | Storage Location |
| --- | --- | --- | --- |
| Calendar events | Data that’s available from the calendar associated with a user’s connected account. | Create Salesforce Event records; added to activity timeline and Salesforce calendar. | Salesforce Platform |
| Email accounts | Includes a user's email address, service, and domain. | Connect a user’s email account to Salesforce. | Salesforce Platform |
| Email attachments | Metadata of email attachments. | Not used | Not stored |
| Email header, body, and metadata | Configurations using full-email capture include the subject, from, to, cc, body, and sent date email fields. Users can override the configuration setting and opt-in to header-only capture for themselves. Configurations using header-only email capture exclude email message subject and body. | Added to activity timeline of related Salesforce records. | Salesforce Platform |
| OAuth tokens | Access and refresh tokens that the email and calendar service issues when a user’s account is connected to Salesforce. An access token is a short-lived credential that grants access to the user’s account data. A refresh token is a long-lived credential that’s used to get a new access token without requiring the user to log in again. | Authenticate requests to the user’s email and calendar service so that Momentum can capture data from their connected account. | Not stored |
| User credentials | The username and password for a user’s email and calendar account. | Momentum uses OAuth 2.0 to connect a user’s account to Salesforce, so users don’t share their passwords with Salesforce. If users change their email password after connecting their account, they don’t need to reauthenticate. | Not stored |
| User settings | Includes metadata about the user’s personal mailbox settings and Salesforce in-app settings. | Not used | Not stored |

## Retention and Deletion

Data captured using Momentum, like all data stored on the Salesforce Platform and Data 360, isn’t automatically deleted. Momentum calculates data retention for events, video calls, and email messages based on the date the activity gets added to Salesforce, not when it occurred.

Data is retained unless it’s intentionally deleted either programmatically or manually. Salesforce admins can delete personal data to comply with customer requests. Deleting an activity, such as an event, call, or email, removes it from Activity Platform Hyperforce servers and the activity timeline. Admins can delete activities based on an email address or username.