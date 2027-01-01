---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fde00b9ba00ed8e28c86c240d30e45d91192e24ff463439bd6874dfb06e364dc
title: Impact of Duplicate Rules in Candidate Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_duplicate_rules_impact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_duplicate_rules_impact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd0c3325cd1db096da32aa181755d65c4d8e1c6b218b1fd33d0eea0c108f290
description: In Candidate Registration, the behavior of account creation and associated records is determined by whether duplicate rules are enabled. Candidate registration for a trial results in the creation of an account record and an associated research study candidate record. Registration for future trials results in the creation of a lead record and a consent record.
products:
  - Life Sciences
release: "264"
---
# Impact of Duplicate Rules in Candidate Registration

In Candidate Registration, the behavior of account creation and associated records is determined by whether duplicate rules are enabled. Candidate registration for a trial results in the creation of an account record and an associated research study candidate record. Registration for future trials results in the creation of a lead record and a consent record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

## Duplicate Rules Enabled for Person Account

Logged-in Users:

- Registering with a new email ID: Registration is successful and an account is created with a research study candidate record having a lookup to the newly created account.
- Registering with an email ID already used for prior registration: Registration fails because the research study candidate record exists for the specified account.
- Registering with an existing email ID for which an account exists: Registration is successful. Duplicate rules prevent the creation of an account. Instead, the feature retrieves the existing account, and a research study candidate record is created and linked to the retrieved account.

Guest Users:

- Registering with a new email ID: Registration is successful and an account is created with a research study candidate record having a lookup to the newly created account.
- Registration fails because duplicate rules prevent new account creation. Because the guest user doesn’t have access to retrieve an existing account ID, the existing account can't be retrieved.

## Duplicate Rules Enabled for Lead

Logged-in Users:

- Registering for future trials with a new email ID: Registration is successful, creating a lead.
- Registering for future trials with an email ID that has a pre-existing lead: Registration is successful. The system uses the existing lead ID and creates a consent record.

Guest Users:

- Registering for future trials with a new email ID: Registration is successful, creating a lead.
- Registering for future trials with an email ID that has a preexisting lead: Registration fails because the duplicate rule prevents the creation of a lead. Because the guest user doesn’t have access to retrieve the existing lead ID, the lead creation fails.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If Duplicate Rules aren't enabled, then for every scenario, a record (duplicate) is created. Candidate Registration doesn't restrict the creation of accounts or leads, resulting in duplicate records.