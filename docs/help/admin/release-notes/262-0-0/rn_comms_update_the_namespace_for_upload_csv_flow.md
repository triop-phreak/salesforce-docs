---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 503470497055c19e2445ca76e719080408a89a709fc84947fd714ab5235f5857
title: Update the Namespace for Upload CSV Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_update_the_namespace_for_upload_csv_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_update_the_namespace_for_upload_csv_flow.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6451f2281de64022768f4dc4f6c3bffba84bbdf6b814c6556014e24d99e0054
description: Update your integrations to reflect the new namespace for the Upload CSV flow. This change ensures that your processes remain compatible with the latest architectural updates. Your admins must use the runtime_rev_mltrcpnt namespace to call this flow successfully.
products:
  - Cross Cloud
release: "262"
---
# Update the Namespace for Upload CSV Flow

Update your integrations to reflect the new namespace for the Upload CSV flow. This change ensures that your processes remain compatible with the latest architectural updates. Your admins must use the runtime\_rev\_mltrcpnt namespace to call this flow successfully.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Communications Cloud Advanced.

**How:** Replace the runtime\_industries\_comms\_\_UploadCSV namespace with runtime\_rev\_mltrcpnt\_\_UploadCSV in your code and API calls. Review any custom components or scripts that trigger the Upload CSV flow to prevent service interruptions.