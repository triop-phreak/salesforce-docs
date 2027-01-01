---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d962a349ecea3fe64a3eb5b03e0735376fe8ff633537e72719aaaacf667cdb6
title: Billing Suspension Target Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing_suspend_and_resume.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_suspend_and_resume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad73701e3365c1cdaac8249cf8cfd1baa01ef25fcca12eb8aae862ab372f320
description: Starting Winter ’27, Billing evaluates billing suspensions as of the target date, not the run date of the invoice batch run. If you set up suspension periods before Winter ’27, invoice runs that use a target date can generate different invoices than before.
products:
  - Revenue Cloud
release: "264"
---
# Billing Suspension Target Date

Starting Winter ’27, Billing evaluates billing suspensions as of the target date, not the run date of the invoice batch run. If you set up suspension periods before Winter ’27, invoice runs that use a target date can generate different invoices than before.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

In earlier releases, a future-dated suspension didn’t affect an invoice run until the run date fell in the suspension window. Review existing suspension dates before you run invoicing with a target date.

For how Billing evaluates suspensions with a target date, billing period count, and multiple suspensions, see [Understand Billing Suspensions and Target Date](https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&release=264.0.0&type=5 "Learn how Billing evaluates suspensions when invoice runs and the Invoice Creation API use a target date or billing period count.").

#### See Also

- [Understand Billing Suspensions and Target Date](https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&type=5&language=en_US)