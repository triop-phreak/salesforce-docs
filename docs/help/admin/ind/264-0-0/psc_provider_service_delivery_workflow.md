---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a7ad03b4130207c2e7be0ba9c7a7bd9da8d3f33dd38ccb13c2a235388b5ff98
title: Provider Service Delivery Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_service_delivery_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_service_delivery_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a43c03375f9ec96ab1fa6f2594663ec1b441e86dc0ddff1b5d948901f405d8a
description: Understand how caseworkers and providers collaborate to deliver services to constituents in Public Sector.
products:
  - Public Sector
release: "264"
---
# Provider Service Delivery Workflow

Understand how caseworkers and providers collaborate to deliver services to constituents in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Provider service delivery workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_provider_service_delivery_workflow.png)

1\. Search for Providers and Refer Constituents

After the caseworker creates care plans, goal assignments, and benefits for the constituents, and determines the services that a constituent needs, they use provider search to find suitable providers who offer those services. Then, they use the provider referral guided flow to refer the constituent to the providers. The flow creates a referral record per provider that’s related to the case, constituent account, and the provider.

See [Provider Search](https://help.salesforce.com/s/articleView?id=ind.psc_provider_search.htm&type=5&language=en_US) and [Provider Referral Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_provider_referral_flow.htm&type=5&language=en_US).

2\. Accept Referrals and Request Authorization

Providers review incoming referrals on the Home page of the provider site. They determine which referrals they can service, and then ask the caseworker to authorize them. See [Build a Provider Site](https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_create.htm&type=5&language=en_US).

3\. Authorize Service Delivery Referrals

Caseworkers review the referral authorization requests and select one of them to serve the constituent. On the referral record, they click **Authorize Referral**.

![The Referral page, showing where to authorize the referral](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_authorize_referral.png)

See [Authorize Referrals for Providers in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_authorize_referral.htm&release=264.0.0&type=5 "Review referral authorization requests and authorize a provider to serve a constituent.").

Providers review the authorized referrals on the Clients page of the provider site.

4\. Schedule and Sessions Exist?

When they receive an authorized referral, the provider determines the benefit sessions that the constituent requires and check whether the sessions are scheduled.

4a. Create and Submit a Schedule for Approval

If sessions are unavailable, the provider creates a schedule from the Schedules page in the provider site. The provider submits the schedule to the caseworker for approval.

4b. Approve Schedule and Create Sessions

The caseworker reviews the benefit schedule from the provider. If it’s acceptable, on the benefit schedule to be approved, they click **Approve & Create Sessions**.

![The Benefit Schedule page, showing where to approve the schedule and create sessions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_approve_schedule.png)

See [Approve Schedules from Providers in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_approve_schedule.htm&release=264.0.0&type=5 "Review and approve benefit schedules from providers to create benefit sessions for every instance of a delivered service.").

The approval flow creates the benefit schedule and benefit sessions.

Providers review the approved benefit schedules on the Schedules page of the provider site.

5\. Enroll Constituent in Sessions

To enroll the constituent in sessions, the provider goes to the Clients page of the provider site and selects a benefit assignment. Then, from the Benefit Disbursement tab, they enroll the constituent in one or more benefit sessions. The flow creates a benefit disbursement record for every session enrollment.

6\. Track Constituent Attendance

Providers use the Attendance page of the site to track the constituent’s attendance at every session. The related benefit disbursement records are updated with the attendance status and disbursed quantity of the benefit.

Caseworkers review the constituent’s attendance and disbursement quantities on the benefit assignment record. See [Add Benefit Disbursements to a Page](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_prereqs.htm&type=5&language=en_US)

#### See Also

- [Provider Search](https://help.salesforce.com/s/articleView?id=ind.psc_provider_search.htm&type=5&language=en_US)
- [Provider Recruitment](https://help.salesforce.com/s/articleView?id=sf.psc_provider_recruitment.htm&language=en_US)
- [Build a Provider Site](https://help.salesforce.com/s/articleView?id=ind.psc_service_provider_portal.htm&type=5&language=en_US)