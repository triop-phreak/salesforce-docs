---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8f0c20ec801dc0dde09f23797018fec25ea5880f65ca5ac4c5c64d9a698194
title: How Performance Priming Briefcases Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_perf_priming_briefcases_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_briefcases_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68e13d02274662e324edc52388695c5d68d70d93e2191b485c6b91752506a9a6
description: After you turn on Performance Priming, Field Service creates offline Briefcases for eligible profiles to control which records and metadata sync to mobile clients.
products:
  - Field Service
release: "264"
---
# How Performance Priming Briefcases Work

After you turn on Performance Priming, Field Service creates offline Briefcases for eligible profiles to control which records and metadata sync to mobile clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Performance Priming Briefcases are read-only in [Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US). To change which records are primed, update the page layouts and list views assigned to mobile user profiles.

Briefcases regenerate automatically during nightly scheduled jobs, or you can regenerate them manually after making layout changes. Users can check the notification bell for updates.

## Resolve the Briefcase Rule Limit Warning

Performance Priming Briefcases support a maximum of 1,000 auto-generated rules.

If your org's page layouts generate more rules than this limit, Salesforce trims the excess rules, typically the "leaf" rules deepest in the object hierarchy. Salesforce then shows a warning on the affected Briefcase, such as _You exceeded the limit of 1,000 rules by \[number\]._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Trimmed rules don't affect priming of your primary records, such as service appointments or work orders. However, related data deep in the hierarchy isn't primed for offline use.

To resolve this warning:

1. Review the page layouts assigned to your mobile users' profiles, not just for Service Appointment and Work Order, but also for related objects.
2. Determine whether mobile users need the data primed for offline use for each related object. If not, remove the unnecessary related lists or fields from the page layout.
3. If a page layout serves multiple use cases, such as both field technicians and back-office staff, clone the layout and create a use-case-specific version. Remove unnecessary related lists from the technician-specific layout only, so other users aren't affected.
4. Save your changes. Briefcases regenerate automatically every 24 hours. You can also manually regenerate the Briefcase through the Briefcase UI. See [Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US).
5. Confirm that the warning is cleared on the regenerated Briefcase.

#### See Also

- [Performance Priming Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_limits_considerations.htm&release=264.0.0&type=5 "The Salesforce Field Service mobile app intelligently primes data to support offline work. Note these limitations and considerations.")