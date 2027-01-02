---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86ff69e39b0d4444914b66f14260280eb18fa46238a850867254dfc8aa1e4468
title: Fundraising Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/fundraising-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05c5ce3a74cd38df1d816c86679749693b89a5391cc2ecaaf461e72c5e96165b
products:
  - Nonprofit
---

# Fundraising Invocable Actions

Use actions to add more functionality to your applications. Choose from standard actions, such as processing gift entries, update processed gift entries, manage gift default designations, and manage gift transaction designations.

To know more about invocable actions, see [Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm) and [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm).

- **[Close Gift Commitment Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-close-gift-commitment.md)**

  Updates the status of a gift commitment to closed and updates the status for each of its unpaid and failed gift transactions.

- **[Manage Custom Gift Commitment Schedules Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-custom-gift-cmt-schedule.md)**

  Creates or updates up to 15 custom gift commitment schedule records and their associated gift transaction records.

- **[Manage Gift Default Designations Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-gift-default-designations.md)**

  Creates and manages Gift Default Designation records for a gift entry associated with a campaign, opportunity, or gift commitment.

- **[Manage Gift Transaction Designations Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-gift-trxn-designations.md)**

  Creates and manages Gift Transaction Designation records for a gift transaction.

- **[Manage Recurring Gift Commitment Schedule Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-manage-recurring-gift-cmt-schedule.md)**

  Creates or updates a recurring type of gift commitment schedule record and creates the first upcoming gift commitment transaction record.

- **[Process Gift Entries Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-process-gift-entries.md)**

  Processes, singly or as part of a batch, a specified gift entry ID, creating related donor, gift transaction, gift transaction designation, and gift soft credit records. You may also test gift entry processing to check for errors before creating related records.

- **[Pause Gift Commitment Schedule Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-pause-gift-commitment-schedule.md)**

  Pauses a gift commitment schedule for a specified period of time.

- **[Process Gift Commitment Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-process-gift-commitment.md)**

  Updates the status and other relevant fields for a gift commitment based on the statuses of the associated gift transactions and the current gift commitment schedule.

- **[Resume Gift Commitment Schedule Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-resume-gift-commitment-schedule.md)**

  Resumes a paused gift commitment schedule on a specified date.

- **[Update Processed Gift Entries Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-update-gift-entries.md)**

  Updates the status of a specified gift entry record that is already processed. If the processing fails, the failure reason is updated.

- **[Recalculate Household Names Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-recalculate-household-names.md)**

  Recalculates the names of household accounts based on changes to the household members.

- **[Create Households for Person Accounts Action](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-create-households-for-person-accounts.md)**

  Creates household accounts and related records for specified person accounts.
