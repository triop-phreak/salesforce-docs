---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8553cd5a0bc73e6235e6dcf4d207e146fe7b1166ce0af7e84b7011c7e5b90776
title: Student Success Hub Winter '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/student_success_hub_release_notes_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.student_success_hub_release_notes_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6bf7175b0654c79d07dfe24b7efc4167b2743ac205d2e374e57bbc8e34a05a6
description: Learn what's in Student Success Hub (version 2.62) in Winter '23.
products:
  - Education
release: "264"
---
# Student Success Hub Winter '23 Release Notes

Learn what's in Student Success Hub (version 2.62) in Winter '23.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.student_success_hub_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Student Success Hub (version 2.62) in Winter '23.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.student_success_hub_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the issue that we fixed in Student Success Hub (version 2.62) in Winter '23.

## Changes

Learn about the enhancements in Student Success Hub (version 2.62) in Winter '23.

### Student Success Hub Fixes and Minor Enhancements

- We fixed a bug where Shield Platform Encryption was preventing upgrades to SSH Production orgs when the Subject field on Case was encrypted.
- To avoid unexpected errors when trying to Enable Custom Appointment Length in Appointment Manager Settings, we now show up to 500 topics.
- You can now make comments required for topics in the Scheduling Wizard using a new checkbox in the SSH Hierarchy Settings.

### Student Success Alerts Slack App

- Support Staff can now enter /student-alert-help into the Slack app and get an overview of Student Success Alerts and how to get support.
- Because Student Success Alerts doesn't respond directly to user messages, we disabled input in the messages tab.

## Issues Closed

Learn about the issue that we fixed in Student Success Hub (version 2.62) in Winter '23.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000001t7iwqay&title=ssh-shield-platform-encryption-preventing-push-upgrades-to-ssh-production-orgs-when-subject-field-on-case-has-been-encrypted): Shield Platform Encryption preventing push upgrades to SSH Production orgs when "Subject" field on Case has been encrypted.