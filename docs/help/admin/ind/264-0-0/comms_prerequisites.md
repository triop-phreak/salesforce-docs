---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b2b890d6221598b017153e78bb6c31ccea0abf366f491db4713d2f79abdab64
title: Prerequisites for CME MP and RC Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 809d1fcf4ade89f41842c99ff5604701b945c7f9274e35d7a18457ba8a404242
description: Establish the org-level baseline before any co-existence configuration begins.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Prerequisites for CME MP and RC Coexistence

Establish the org-level baseline before any co-existence configuration begins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

**Org and installation** Both apps (CME MP and RC) can be installed and used on the same org, but before doing that on a production org, this coexistence should first be tested for your implementation in sandbox. Ideally, customers would already have the CME managed package installed on their orgs, and they would want to enable RC on the same org. Considering this, when trying or testing the coexistence setup for implementation in your sandbox, you will need to install CME MP first and then enable and set up RC.

**Users and Permissions** Create specific non-admin test users: one CME MP only, one RC only, and one shared admin, so both operating models are in use. Apps are assigned to a user via a profile or permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Full migration from CME MP to RC isn’t covered here. Coexistence is a structural arrangement, not a migration path. Doesn’t cover interoperability between CME MP and RC, they’re independent.

## The Differentiator Model

Use the differentiator or marker pattern to segregate records between CME MP and RC. This gives end users a clear view of which records they’re accessing. Consider deciding on the differentiator before starting the usage of RC on CME MP org.

Recommended differentiator pattern: mark the new, default the incumbent. Mark only the net-new RC records explicitly. Anything unmarked is treated as CME MP. Because CME MP is the incumbent and RC is new, this avoids reclassifying any existing CME MP data.

Apply this by object capability:

- Record type (preference) where the object supports it — Product, Order, Opportunity, and Quote.
    - CME MP keeps its standard record types unchanged; for RC create net-new record types.
- A custom field (for example, `SourceApp__c`) where there’s no usable record type — Pricebook. Set it to `RC` at creation. A blank value means CME MP.
    - Pricebook Entry inherits its parent Pricebook — it may not carry any marker of its own.
    - Filter idiom: If the marker value is `RC` — treat everything that isn’t `RC` as CME MP (this correctly includes unmarked records). Avoid explicit filter on specific `CME` value.
- Guarantee RC marking — default record type per RC profile, default field value, and a validation rule. An unmarked RC record is silently treated as CME MP. A blank marker is a legitimate CME MP state, not missing data.

## Considerations

- Isolation before integration. The two apps (CME MP and RC) are functionally separate. As much as possible, try to keep the data each uses or generates separately. Shared functions (report generation, global search) will surface data from both; handle them explicitly.
- Mark the new, default the incumbent. When distinguishing records, mark only the RC (net-new) records explicitly. Everything unmarked is treated as CME MP. This avoids reclassifying existing CME MP data.
- Use separate profiles and users for CME MP and RC where possible, and assign the respective apps to the correct profiles.
- Admin user runs are smoke checks only. Where possible, try for using dedicated CME MP only and RC only non admin users.
- Verify co-existence in a sandbox first, resolve conflicts, test, and then promote to production. Some conflicts are specific to a customer's own implementation.
- Use only the app-specific and related apps when designing each application's (CME MP and RC) objects.
- Run test automation simultaneously across both apps to verify co-existence scenarios.