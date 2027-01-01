---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aabd417a77b312b4b367d0092fae192abe92c094b0d32722916cfab25a171303
title: Manage Timesheets and Timesheet Entries with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_aslm_tmsht_agentforce_manage_timesheets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_agentforce_manage_timesheets.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f04879809bcb6b8a1a6ae64a722a4576ccb39296b1039a87e12f322cfb7c6e3
description: Service resources can now record their activities, such as work, drive, and break times. They can also access a comprehensive view of timesheet data, including status and validation errors, to resolve issues. Furthermore, they can seamlessly initiate the verification or submission process for their timesheets.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manage Timesheets and Timesheet Entries with Agentforce

Service resources can now record their activities, such as work, drive, and break times. They can also access a comprehensive view of timesheet data, including status and validation errors, to resolve issues. Furthermore, they can seamlessly initiate the verification or submission process for their timesheets.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce Employee Agent add-on. ‌Agentforce Employee Agent uses Flex Credits under the Salesforce Foundations Entitlements model.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_important.png)

Important This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US) and may consume Einstein Requests or Flex Credits or Data Cloud Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_solutions.htm) and Data Cloud are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note

The user interface of this product is available only in English and may not be fully supported in other languages.

**Who:** To use Agentforce for Timesheets, you need the Agentforce Employee Agent add-on and the relevant Field Service permissions.

**How:** Use these actions to manage timesheets within Agentforce.

- **Create Timesheets and Timesheet Entries:** Creates timesheets and entries for the current user. Categories for entries can be resolved to values such as WorkTime, DriveTime, BreakTime, and MealTime.
- **Verify Or Submit Timesheet:** Initiates the process of verification or submission for a specific timesheet date.
- **Get Timesheet Details:** Gets the main timesheet record, associated entries, and any unresolved validation errors for a selected date.