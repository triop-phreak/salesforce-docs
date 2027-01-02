---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0eb5b609a2a55cfa7bb3bbe5ac54b8de06e6ec7270948a27bcfcdc00a096ce8
title: Monitor the Cloning Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_monitor_clone.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_monitor_clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c706a6909b3e1e85c76fe7e95a2f3be482cbdfb37753fa75a18a16106deb1f3
products:
  - B2C Commerce
---
# Monitor the Cloning Process

Track the progress of clone operations and view details about cloned sandboxes in Control Center.

## View Source Sandbox Status

Once the clone is initiated:

1. The **source sandbox** shows status **Cloning** in the instance list.
2. All actions for the source sandbox are temporarily disabled.
3. The cloning process includes these stages:
   - **Prep Instance**: Validation and preparation
   - **Data Backup**: Creating consistent snapshot
   - **Data Restore**: Provisioning and restoring data
   - **Post Validation**: Configuration and activation
4. When cloning completes, the source sandbox returns to its previous state (Running or Stopped) and all actions are re-enabled.

## View Cloned Sandbox

As the cloned sandbox is created:

1. The **target sandbox** appears in the instance list with status **Setting Up**.
2. When setup completes, the status changes to **Running** (if clone succeeds) or **Failed** (if clone fails).
3. A **Clone** badge appears next to the cloned instance. Click the badge to view clone details:
   - Source instance identifier
   - Target instance identifier
   - Clone timestamp
   - Storefront count
   - Custom code version
   - Database size
   - File system size
