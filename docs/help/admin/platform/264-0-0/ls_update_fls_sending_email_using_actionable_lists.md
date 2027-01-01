---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beefa93fb1309c31a781d1f0e079718776cb124c80bdcabc81ee0130d93c7e0b
title: Set Email Field-Level Security to Share Availability Using an Actionable List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_fls_sending_email_using_actionable_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_fls_sending_email_using_actionable_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf23b4c10f226fd85854c37512c181d9ae8ca19296d227fc9a2163da5a8bb0a8
description: To invoke the Send Appointment Invitation to Actionable List Members standard flow for sharing availability using an actionable list, configure the field-level security on the Email field on the contact, lead, and person account objects.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Email Field-Level Security to Share Availability Using an Actionable List

To invoke the Send Appointment Invitation to Actionable List Members standard flow for sharing availability using an actionable list, configure the field-level security on the Email field on the contact, lead, and person account objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter Object Manager, and select **Object Manager**.
2. Select the lead object.
3. Select **Fields & Relationships**.
4. Select **Email**.
5. Click **Set Field-Level Security**.
6. Select **Visible** for all profiles, including the System Administrator.
7. Save your changes.
8. Click **Object Manager**.
9. Repeat these steps for the contact and account objects.