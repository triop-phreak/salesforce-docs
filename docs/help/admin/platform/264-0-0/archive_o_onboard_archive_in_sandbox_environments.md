---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca50325a0d9a549b9545d8b86e17d58a63e05622135928fcc1b69887d387c0b8
title: Onboard the Archive Managed Package in Sandbox Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_onboard_archive_in_sandbox_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_onboard_archive_in_sandbox_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6680981283adbb7aa3e94b0b32a8b8ceaf8eba7268eecf0f6362a3cbe8384a31
description: Onboard and manage the Archive managed package within sandbox environments, including the procedures for trial mode, and re-onboarding after a sandbox refreshes.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Onboard the Archive Managed Package in Sandbox Environments

Onboard and manage the Archive managed package within sandbox environments, including the procedures for trial mode, and re-onboarding after a sandbox refreshes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

## Trial Mode Onboarding

When you install the Archive Package in trial mode:

- A banner appears, indicating that the package is in trial mode.
- The Archive package is fully functional.
- The trial mode banner remains visible for 300 days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Reach out to your Account Executive before your trial period ends.

## Re-Onboard for Refreshed Sandboxes

Salesforce sandboxes are typically refreshed every 180 days (six months). This refresh process generates a new and unique Org ID for the sandbox, meaning that re-onboarding of the Archive Package is required.

## Re-Authenticate Refreshed Sandboxes

After a sandbox refresh, you must re-authenticate your user account. This step is crucial because the new sandbox has a unique Org ID, which requires the creation of a new Archive service.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note These procedures are specific to Salesforce Sandbox environments and don't apply to production environments.

By following these steps, the Archive Package remains fully functional and up-to-date in your Salesforce sandbox environment.

## Important Consideration for Production Sandboxes

If your sandbox environment was created from a production org where the Archive Package is installed, you must reinstall the Archive Package within the sandbox. Don't attempt to re-onboard directly from the production installation.