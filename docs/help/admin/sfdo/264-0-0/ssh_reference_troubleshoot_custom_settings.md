---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df4fba7266f5e3a383cf202286ac16ff45d64659c7f3f5d452695a71d1a6f14f
title: Troubleshoot Custom Settings Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_reference_troubleshoot_custom_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_troubleshoot_custom_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b746ee252a5d84fc28311d2158333674cb177f1dfbd57a83eb46e14214d59ca
description: Make sure your Custom Settings are configured for appointments in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Troubleshoot Custom Settings Configuration

Make sure your Custom Settings are configured for appointments in Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

A lot of appointment availability and appointment scheduling functionality relies on [SSH Hierarchy Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_custom_settings.htm&release=264.0.0&type=5 "Review the SSH Hierarchy Settings and SSH Queuing Settings in Custom Settings.") in Custom Settings. These settings allow you to customize the use of record types, Event types, appointment locations, and more. The Default Organization Level Value must have all values specified. Upon installation, some of these values are already set. Others require some setup.

Keep in mind these guidelines:

- When specifying record type values in custom settings, use the API name, not the label. For example, use SupportEvent, not Support Event.
- Custom settings records are automatically created for individual users at the time that they update their appointment availability settings. If Student Success Hub isn't working correctly for one support staff member but works for other users with the same role, profile, and assigned permission sets, consider checking the SSH Hierarchy Settings record for the individual user.
- Once Student Success Hub is configured in production, any sandbox created from production maintains the correct custom settings. However, custom settings data can't be moved between environments via change set or metadata deployment. Any new environment requires that you configure those settings again manually.