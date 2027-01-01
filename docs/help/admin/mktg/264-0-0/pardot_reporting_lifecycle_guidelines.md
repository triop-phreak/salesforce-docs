---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54891ba6646f2fa9dd37a0dd6707adff0b85093f95f63b7d8b99775da0200a43
title: Guidelines for Using the Lifecycle Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_reporting_lifecycle_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_reporting_lifecycle_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b95b1bea976ca85a1bb600ddfe515a1798b51827fa516af9e3c22a33ada71ac
description: Keep these guidelines in mind when using the Lifecycle report.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Guidelines for Using the Lifecycle Report

Keep these guidelines in mind when using the Lifecycle report.

- The creation and assignment dates determining a prospect’s lifecycle stage are based on Account Engagement dates, not CRM dates. CRM dates are used for opportunity creation and opportunity won dates when the business unit is connected to a CRM. If the business unit isn’t connected to a CRM, Account Engagement looks internally for the opportunity creation and won dates.
- New customers can see skewed lifecycle reports during the first month or quarter because Account Engagement doesn’t back-date creation and assignment dates.
- The Lifecycle report doesn’t account for unassignments that are then reassigned or for opportunities created and then deleted. When the prospect is added to a stage, you can’t move the stage backward or remove it. The prospect can only wait in the current stage until the next stage’s criteria is met.
- Prospects don’t move through the lifecycle funnel more than once, even if they’re associated with multiple won opportunities.
- For Account Engagement to sync opportunity data, the opportunity must be associated with a contact in the CRM.
- Multiple contacts tied to the same opportunity appear as separate entries in the SQL portion of the report. However, when the deal closes, the opportunity appears as one win in the Won Deals end of the funnel.