---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cafab9c81fd6933c93490d6d2168bc9d9d0f7e5508a8f7621732b9e0f96de30d
title: Keep Custom Job History When You Import Jobs in Replace Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_job_history_replace_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_job_history_replace_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492ac5f241cdf1da34cd71f380baa1d87fa07e5c079023f8cd7341cb067070d2
description: When you import a custom job in Replace mode, the existing job history stays in place if a job with the same job ID already exists. Previously, importing a custom job removed that history. Job history is removed only when the import uses Delete mode. Successful job executions are still removed after 5 days, and failed job executions are still removed after 25 days.
products:
  - Cross Cloud
release: "264"
---
# Keep Custom Job History When You Import Jobs in Replace Mode

When you import a custom job in Replace mode, the existing job history stays in place if a job with the same job ID already exists. Previously, importing a custom job removed that history. Job history is removed only when the import uses Delete mode. Successful job executions are still removed after 5 days, and failed job executions are still removed after 25 days.

**Where:** This change applies to B2C Commerce.

**How:** No setup is required. To import custom jobs, in Business Manager click App Launcher, and then select **Administration** | **Operations** | **Import & Export**. You can also import custom jobs with a site import. Replace mode keeps the job history when the import file includes a job ID that already exists. Delete mode removes that job history.