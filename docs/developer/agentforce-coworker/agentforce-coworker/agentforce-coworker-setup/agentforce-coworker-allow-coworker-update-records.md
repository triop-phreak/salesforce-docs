---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d7b6307c21f8333173c01504493a831c371c5d1e001e20dcf418abcd1aded15
title: Give Users Access to Create and Update Records with Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-allow-coworker-update-records.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-allow-coworker-update-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c57ac80d2de18ff3af33ca48154458270c1f705ea731d8bcef51afab7ceed8
products:
  - Agentforce
---
# Give Users Access to Create and Update Records with Agentforce Coworker

When you turn on Agentforce Coworker, Salesforce CRM is added as a source. Turn on Agent Actions so your users can create and update Salesforce CRM records from the Agentforce Coworker search bar. Agentforce Coworker proposes each change, and the user confirms it before the record is saved. Agentforce Coworker creates and updates only Salesforce CRM records, and it uses each user's existing object and field permissions.

| **REQUIRED EDITIONS, ROLES, AND PERMISSIONS**                  |                                                                   |
| -------------------------------------------------------------- | ----------------------------------------------------------------- |
| Available in:                                                  | Enterprise, Unlimited, and Agentforce 1 Editions                  |
| To turn on, configure, or grant access to Agentforce Coworker: | System Admin Profile and Agentforce Coworker Admin Permission Set |

## Tasks Before You Begin

Before you turn on Agent Actions, complete these setup tasks.

- Turn on Agentforce Coworker. See [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.md#turn-on-agentforce-coworker).
- Give users Agentforce Coworker access. See [Add or Remove User Access in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.md#add-or-remove-user-access-in-agentforce-coworker).

## Considerations Before You Begin

Review these limits before you give users create and update access. They affect how Agentforce Coworker saves records and what you can control as an admin.

- **User permissions:** Agentforce Coworker creates and updates records by using the current user's permissions. It proposes only the create and update actions that the user can perform.
- **Record limit:** Users create or update up to 15 records in a single command.
- **Admin controls:** Use Agent Actions on the Salesforce CRM source in the **Add Existing Data** table to give or remove this access. You can't restrict create and update capabilities to specific users, objects, or fields.
- **Page layout required fields:** A field can be required at the field level in **Object Manager > Fields & Relationships** or on a page layout. For example, page layouts mark required fields with an asterisk. Currently, Agentforce Coworker checks only field-level requirements, not page-layout required fields. Agentforce Coworker can create or update a record that appears valid. When a user opens that record in Salesforce, they can see empty fields that the page layout requires.
- **Field dependencies and validation rules:** Agentforce Coworker sometimes proposes a create or update action without applying field dependencies or validation rules. If the proposed change violates a rule, the create or update action doesn't go through after confirmation.
- **Audit trail:** Salesforce doesn't provide a dedicated audit log for records that Agentforce Coworker creates or updates. Standard field history and audit trail still apply. They don't distinguish changes that Agentforce Coworker makes from changes that users make.

## Turn On Agent Actions

Turn on Agent Actions for the Salesforce CRM source in the **Add Existing Data** table.

1. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-open-setup-page.md).
2. In the **Add Existing Data** table, find the Salesforce CRM source.
3. In the **Agent Actions** column, turn on Agent Actions. To remove this access, turn off Agent Actions.

After Agent Actions is turned on, users with Agentforce Coworker access can create and update Salesforce CRM records from Ask mode. To walk through this flow, see [Search or Create and Modify Records with Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-manage-experience/agentforce-coworker-navigate-the-experience.md#search-or-create-and-modify-records-with-agentforce-coworker).
