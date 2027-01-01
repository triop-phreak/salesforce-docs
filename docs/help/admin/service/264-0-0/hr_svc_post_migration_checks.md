---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6968b13c141a3c65776f69789269e87c601b368ee51d07a8c24bdf81964af40
title: Post Migration Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_post_migration_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_post_migration_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6959e4eef3b5c8baffc6448aee6efcd2942d26f77a77e85259ab5e72b63a6015
description: Platform User License (PUL) users and UEL users have different sharing behavior. Without the right controls, PUL users might edit cases they do not own or view internal case comments. Review the settings below to prevent unintended access. While validation is optional, we recommend completing these steps to ensure all features function as expected after the migration.
products:
  - Service Cloud
release: "264"
---
# Post Migration Checks

Platform User License (PUL) users and UEL users have different sharing behavior. Without the right controls, PUL users might edit cases they do not own or view internal case comments. Review the settings below to prevent unintended access. While validation is optional, we recommend completing these steps to ensure all features function as expected after the migration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Verify Core License And Feature Settings

Confirm that the required baseline settings are enabled for both UEL and PUL license types.

- Set External Org-Wide Defaults (OWD) to Private for both license types.
- For PUL users, set Internal OWD to Private.
- Confirm the following are enabled (True) for both license types:
    - Person Accounts
    - Network features (Enabled, Member, and Internal User)
    - Employee Linkage

## Verify Security Settings

Configure PUL users as requestor-only users and prevent unintended access.

- Set internal Org-Wide Defaults (OWD) to Private.
- Enable the NetworkOnlyInternalUser profile permission for PUL users who should have requestor-only access.
- Use custom public groups to separate requestor-only PUL users from standard internal users.
- Configure sharing rules so requestors get access to the correct records, independent of internal user groups.
- Use Apex to ensure Chatter feeds and Case comments created by PUL users are marked public/external only.

## Verify Employee Record Permissions

Protect employee data by limiting visibility and edit access.

- Remove the View Employee user button unless all users should be able to access Employee information.
- Restrict edit access on Employee records to admins only. Otherwise, users can change their own Employee Status, Start Date, and Employee Number.