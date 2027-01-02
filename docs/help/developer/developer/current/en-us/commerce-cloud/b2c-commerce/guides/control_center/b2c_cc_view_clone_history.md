---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca7accd1fbdf4d34bed0474142525e80bdb2463f13d3f2dcac1e0fecd132d6c6
title: View Clone History for On-Demand Sandboxes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_view_clone_history.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_view_clone_history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ddbd677ad5b4bcee70d6105d321a5f68ff83329da198d6c71cf5a68ea912f4c
products:
  - B2C Commerce
---
# View Clone History for On-Demand Sandboxes

View all clone operations associated with a specific sandbox, including details about source and target instances, status, and data copied.

1. Log in to Control Center.
2. Click the sandbox instance you want to view.
3. Navigate to the **Activity Timeline** tab. All clone operations associated with this sandbox are listed chronologically. The top right displays a summary count of clones by status: Completed, Failed, and In Progress.
4. Click **Expand** on any clone entry to view details.
   - Clone details include:
     - Source and target instance identifiers
     - Clone status and progress
     - Duration and timestamps
     - Data copied over
     - Storefront copied
     - Active code version
