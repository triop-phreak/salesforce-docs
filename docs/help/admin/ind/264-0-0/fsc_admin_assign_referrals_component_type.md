---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad18164782a6cbd0d16359e5b05c25e1ec5ffe83fccbe288edb79891bf83527
title: Add the Referral Component to Lightning Pages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_referrals_component_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_referrals_component_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f99bcc8e7c482cb0841cec66ac421cb07f1abcc850105a07b42cd16038dd5bca
description: You can add the referral component to Lightning pages to enable users to create specific referral record types. You can add multiple versions of the component to enable various referral record types to be created from a page.
products:
  - Financial Services
release: "264"
---
# Add the Referral Component to Lightning Pages (Managed Package)

You can add the referral component to Lightning pages to enable users to create specific referral record types. You can add multiple versions of the component to enable various referral record types to be created from a page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **Clone** next to the Lightning Page you want to add the referral component to.
3. In the Search components box, enter Referrals Create Form.
4. Locate the Referrals Create Form component and drag it to an appropriate position on the page.
5. In Referral Record Type, select a referral record type.
6. As needed, repeat steps 3 through 5 to add a component for another referral record type.
7. Save your changes.
8. For the profiles that use the cloned page, activate the cloned page.