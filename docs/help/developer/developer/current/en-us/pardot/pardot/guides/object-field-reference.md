---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6459651b9a71ed3782e76c9ea69f481d384a62a1b740d9138581f47abe23f8cc
title: Object Field References
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/object-field-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/object-field-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197dc81090a4888a1aa408385cc38e93496bb88759880325f6b6e29d0c400f56
products:
  - Marketing Cloud Account Engagement
---
# Object Field References

- Requests `create`, `update`, and `upsert` manipulate fields marked as 'Editable'.
- 'Required' means that the specified field can't be left without a value during `insert` and some `upsert` requests. Account Engagement declines any `update` request that clears a required field.
- During `update` requests, unless otherwise specified the parameter names submitted to the API and tag names in the API's response match field names within the Account Engagement user interface.

## Account

| Field Name                   | Data Type | Required | Editable | Description                                    |
| ---------------------------- | --------- | -------- | -------- | ---------------------------------------------- |
| **`id`**                     | integer   |          |          | Account Engagement ID for this account.        |
| **`level`**                  | string    |          |          | The level of product for the account.          |
| **`website`**                | string    |          |          | Account website.                               |
| **`vanity_domain`**          | string    |          |          | Custom vanity domain name.                     |
| **`plugin_campaign_id`**     | integer   |          |          | Plugin ID for account campaign.                |
| **`tracking_code_template`** | string    |          |          | Markup and code for use in tracking templates. |
| **`address1`**               | string    |          |          | Account contact address, line 1.               |
| **`address2`**               | string    |          |          | Account contact address, line 2.               |
| **`city`**                   | string    |          |          | Account contact city.                          |
| **`state`**                  | string    |          |          | Account contact state.                         |
| **`territory`**              | string    |          |          | Account contact territory.                     |
| **`zip`**                    | integer   |          |          | Account contact ZIP code.                      |
| **`country`**                | string    |          |          | Account contact country (full string).         |
| **`phone`**                  | string    |          |          | Account contact phone number.                  |
| **`fax`**                    | string    |          |          | Account contact fax number.                    |

## Campaign

| Field Name | Data Type | Required | Editable | Description                              |
| ---------- | --------- | -------- | -------- | ---------------------------------------- |
| **`id`**   | integer   | X        |          | Account Engagement ID for this campaign. |
| **`name`** | string    |          | X        | Campaign's name.                         |
| **`cost`** | integer   |          | X        | Cost related to the campaign.            |

## Custom Field

| Field Name                         | Data Type | Required | Editable | Description                                                                                            |
| ---------------------------------- | --------- | -------- | -------- | ------------------------------------------------------------------------------------------------------ |
| **`id`**                           | integer   | X        |          | Account Engagement ID for this custom field.                                                           |
| **`name`**                         | string    |          | X        | Custom field's name.                                                                                   |
| **`field_id`**                     | string    |          |          | API ID for custom field                                                                                |
| **`type`**                         | string    |          | X        | Type of field.                                                                                         |
| **`type_id`**                      | integer   |          |          | Account Engagement ID for custom field's type.                                                         |
| **`created_at`**                   | timestamp |          |          | Time custom field is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`**                   | timestamp |          |          | Last time custom field was updated. Time is reported in API user's preferred timezone.                 |
| **`is_record_multiple_responses`** | boolean   |          | X        | If true, this custom field records multiple responses.                                                 |
| **`crm_id`**                       | string    |          | X        | The CRM ID of the field you want to map to this custom field.                                          |
| **`is_use_values`**                | boolean   |          | X        | If true, this custom field uses predefined values.                                                     |
| **`is_analytics_synced`**          | boolean   |          |          | If true, this custom field is marked to sync with Tableau CRM.                                         |

## Custom Redirect

| Field Name        | Data Type | Required | Editable | Description                                                                                               |
| ----------------- | --------- | -------- | -------- | --------------------------------------------------------------------------------------------------------- |
| **`id`**          | integer   | X        |          | Account Engagement ID for this custom redirect.                                                           |
| **`name`**        | string    |          |          | Custom redirect's name.                                                                                   |
| **`Url`**         | string    |          |          | URL for the custom redirect.                                                                              |
| **`destination`** | string    |          |          | URL the custom redirect leads to                                                                          |
| **`campaign`**    | string    |          |          | The campaign associated with this custom redirect.                                                        |
| **`created_at`**  | timestamp |          |          | Time custom redirect is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`**  | timestamp |          |          | Last time custom redirect was updated. Time is reported in API user's preferred timezone.                 |

## Dynamic Content

| Field Name        | Data Type | Required | Editable | Description                                                                                                                                                                                                                                                                                        |
| ----------------- | --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`id`**          | integer   | X        |          | Account Engagement ID for this dynamic content.                                                                                                                                                                                                                                                    |
| **`name`**        | string    |          |          | Dynamic content's name.                                                                                                                                                                                                                                                                            |
| **`embedCode`**   | string    |          |          | Code to embed this dynamic content onto your webpage.                                                                                                                                                                                                                                              |
| **`embedUrl`**    | string    |          |          | URL to embed this dynamic content.                                                                                                                                                                                                                                                                 |
| **`baseContent`** | string    |          |          | The default dynamic content.                                                                                                                                                                                                                                                                       |
| **`basedOn`**     | string    |          |          | Field that this dynamic content is based on.                                                                                                                                                                                                                                                       |
| **`variation`**   | node      |          |          | The variation of content that the prospect sees based on the field's value. **Note:** Information about a variation is returned in a `<variation>` node in the XML response. It contains the value of the field in the `<comparison>` tag and the content of the variation in the `<content>` tag. |
| **`created_at`**  | timestamp |          |          | Time dynamic content is created in Account Engagement. Time is reported in API user's preferred timezone.                                                                                                                                                                                          |
| **`updated_at`**  | timestamp |          |          | Last time dynamic content was updated. Time is reported in API user's preferred timezone.                                                                                                                                                                                                          |

## Email

| Field Name       | Data Type  | Required | Editable | Description                                           |
| ---------------- | ---------- | -------- | -------- | ----------------------------------------------------- |
| **`id`**         | integer    | X        |          | Account Engagement ID for this email.                 |
| **`name`**       | string     |          |          | Name of this email.                                   |
| **`subject`**    | string     |          |          | Email subject.                                        |
| **`message`**    | XML Object |          |          | Contains text and html elements of different formats. |
| **`created_at`** | Timestamp  |          |          | Time the email is created.                            |

## Email Clicks

| Field Name                   | Data Type | Required | Editable | Description                                                                              |
| ---------------------------- | --------- | -------- | -------- | ---------------------------------------------------------------------------------------- |
| **`id`**                     | integer   | X        |          | Account Engagement ID for this email click.                                              |
| **`prospect_id`**            | integer   |          |          | Account Engagement ID for the associated prospect.                                       |
| **`url`**                    | string    |          |          | URL of the email click.                                                                  |
| **`list_email_id`**          | integer   |          |          | Account Engagement ID for the associated list email. Value not present if null.          |
| **`drip_program_action_id`** | integer   |          |          | Account Engagement ID for the associated drip program action. Value not present if null. |
| **`email_template_id`**      | integer   |          |          | Account Engagement ID for the associated email template. Value not present if null.      |
| **`tracker_redirect_id`**    | integer   |          |          | Account Engagement ID for the associated tracker redirect. Value not present if null.    |
| **`created_at`**             | timestamp |          |          | Time that email click occurs. Time is reported in API user's preferred timezone.         |

## Form

| Field Name        | Data Type | Required | Editable | Description                                                                                    |
| ----------------- | --------- | -------- | -------- | ---------------------------------------------------------------------------------------------- |
| **`id`**          | integer   | X        |          | Account Engagement ID for this form.                                                           |
| **`name`**        | string    |          |          | Form's name.                                                                                   |
| **`campaign_id`** | string    |          |          | Account Engagement ID of the campaign associated with this form.                               |
| **`embed_code`**  | string    |          |          | The code used to embed the form on your webpage.                                               |
| **`created_at`**  | timestamp |          |          | Time form is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`**  | timestamp |          |          | Last time form was updated. Time is reported in API user's preferred timezone.                 |

## Identified Company

| Field Name           | Data Type | Required | Editable | Description                                        |
| -------------------- | --------- | -------- | -------- | -------------------------------------------------- |
| **`id`**             | integer   | X        |          | Account Engagement ID for this identified company. |
| **`name`**           | string    |          |          | Identified Company's name.                         |
| **`street_address`** | string    |          |          | Identified Company's street address.               |
| **`city`**           | string    |          |          | Identified Company's city.                         |
| **`state`**          | string    |          |          | Identified Company's state.                        |
| **`postal_code`**    | string    |          |          | Identified Company's postal code.                  |
| **`country`**        | string    |          |          | Identified Company's country.                      |
| **`email`**          | string    |          |          | Identified Company's email address.                |

## Lifecycle History

| Field Name              | Data Type | Required | Editable | Description                                                                                                 |
| ----------------------- | --------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| **`id`**                | integer   | X        |          | Account Engagement ID of this lifecycle history.                                                            |
| **`prospect_id`**       | integer   |          |          | Account Engagement ID for the prospect in this stage.                                                       |
| **`previous_stage_id`** | integer   |          |          | Account Engagement ID of the stage this prospect previously was in.                                         |
| **`next_stage_id`**     | integer   |          |          | Account Engagement ID of the stage this prospect is in next.                                                |
| **`seconds_elapsed`**   | integer   |          |          | Number of seconds for prospect to get to current stage.                                                     |
| **`created_at`**        | timestamp |          |          | Time lifecycle history is created in Account Engagement. Time is reported in API user's preferred timezone. |

## Lifecycle Stage

| Field Name      | Data Type | Required | Editable | Description                                    |
| --------------- | --------- | -------- | -------- | ---------------------------------------------- |
| **`id`**        | integer   | X        |          | Account Engagement ID of this lifecycle stage. |
| **`name`**      | string    |          |          | Lifecycle stage's name.                        |
| **`position`**  | integer   |          |          | Lifecycle stage's position in lifecycle.       |
| **`is_locked`** | boolean   |          |          | If true, lifecycle stage is locked.            |

## List

| Field Name           | Data Type | Required | Editable | Description                                                                                    |
| -------------------- | --------- | -------- | -------- | ---------------------------------------------------------------------------------------------- |
| **`id`**             | integer   | X        |          | Account Engagement ID of this list.                                                            |
| **`name`**           | string    |          | X        | List's name (internal to Account Engagement).                                                  |
| **`is_public`**      | boolean   |          | X        | If true, list shows on EPC pages to prospects.                                                 |
| **`is_dynamic`**     | boolean   |          |          | If true, list has prospects dynamically added to it via a set of chosen rules.                 |
| **`title`**          | string    |          | X        | List's title (visible to subscribers)                                                          |
| **`description`**    | string    |          | X        | List's description.                                                                            |
| **`is_crm_visible`** | boolean   |          | X        | If true, list is visible in CRM, and can be added to, or removed from.                         |
| **`created_at`**     | timestamp |          |          | Time list is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`**     | timestamp |          |          | Last time list was updated. Time is reported in API user's preferred timezone.                 |

## List Membership

| Field Name        | Data Type | Required | Editable | Description                                                                                                    |
| ----------------- | --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| **`id`**          | integer   | X        |          | Account Engagement ID for this list membership.                                                                |
| **`list_id`**     | integer   | X        |          | Account Engagement ID of the list for this membership.                                                         |
| **`prospect_id`** | integer   | X        |          | Account Engagement ID of the prospect for this membership.                                                     |
| **`opted_out`**   | integer   |          | X        | If value is 1, the prospect is unsubscribed from receiving emails from this list.                              |
| **`created_at`**  | timestamp |          |          | Time that this membership is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`**  | timestamp |          |          | Last time that this membership was updated. Time is reported in API user's preferred timezone.                 |

### Additional prospect fields available for Export

When using the [v3 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v3/export-v3.md#list-membership) or [v4 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/export-v4.md#list-membership) to export list membership, the following fields are selectable for export in addition to the [list membership fields](#list-membership) listed above.

**Note**: The following fields are only available via the Export API and are only exported if selected via `fields` parameter specified in export `create` request.

| Field Name       | Data Type | Description                                                      |
| ---------------- | --------- | ---------------------------------------------------------------- |
| **`created_by`** | integer   | Account Engagement ID for the user who created this object.      |
| **`updated_by`** | integer   | Account Engagement ID for the user who last updated this object. |

## Opportunity

| Field Name        | Data Type | Required | Editable | Description                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------- | --------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`id`**          | integer   | X        |          | Account Engagement ID for this opportunity.                                                                                                                                                                                                                                                                                                                                                                                                            |
| **`campaign_id`** | integer   | X        | X        | Account Engagement ID of the campaign associated with this opportunity.<ul><li>**Note**: Information about an opportunity's campaign association is returned in a `<campaign>` node in the XML response. However, updates to campaign associations are made by providing campaign_id=`<campaign_id>` during an `<UPDATE>` request. See [XML Response](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/opportunities-v4.md#xml-response) in the Campaign documentation for more details.</li></ul> |
| **`name`**        | string    | X        | X        | Opportunity's name                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **`value`**       | float     | X        | X        | Opportunity's value.<ul><li>**Restrictions**: The value must be a positive numeric value.</li></ul>                                                                                                                                                                                                                                                                                                                                                    |
| **`probability`** | integer   | X        | X        | Opportunity's probability.<ul><li>**Restrictions**: The value must be a positive integer from 0 through 100, inclusive.</li></ul>                                                                                                                                                                                                                                                                                                                      |
| **`type`**        | string    |          | X        | Opportunity's type.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **`stage`**       | string    |          | X        | Opportunity's stage.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **`status`**      | string    |          | X        | Opportunity's status.<ul><li>**Restrictions**: status must be either won, lost, or open.</li></ul>                                                                                                                                                                                                                                                                                                                                                     |
| **`closed_at`**   | timestamp |          | X        | Opportunity's closed date.<ul><li>**Note** If this field is left blank, the closed_at timestamp (Closed Date within the app) is not set, even when the Opportunity's stage, status, or probability are set to indicate opportunity closure.</li></ul>                                                                                                                                                                                                  |
| **`created_at`**  | timestamp |          |          | Time opportunity is created in Account Engagement. Time is reported in API user's preferred timezone.                                                                                                                                                                                                                                                                                                                                                  |
| **`updated_at`**  | timestamp |          |          | Last time opportunity was updated in Account Engagement. Time is reported in the API user's preferred timezone.                                                                                                                                                                                                                                                                                                                                        |

## Profile

| Field Name | Data Type | Required | Editable | Description                             |
| ---------- | --------- | -------- | -------- | --------------------------------------- |
| **`id`**   | integer   | X        |          | Account Engagement ID for this profile. |
| **`name`** | string    |          |          | Profile's name.                         |

## Profile Criteria

| Field Name    | Data Type | Required | Editable | Description                                                                                                                                                                               |
| ------------- | --------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`id`**      | integer   | X        |          | Required. Account Engagement ID for this profile criteria.                                                                                                                                |
| **`name`**    | string    |          |          | Profile criteria's name.                                                                                                                                                                  |
| **`matches`** | string    |          | X        | The matching status of this profile criteria with the current prospect.<ul><li>**Restrictions:** Updates can be performed by using the values `match`, `nomatch`, or `unknown`.</li></ul> |

## Prospect

| Field Name                | Data Type | Required | Editable | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------- | --------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`id`**                  | integer   | X        |          | Account Engagement ID for this prospect.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **`campaign_id`**         | integer   |          | X        | Account Engagement ID of the campaign associated with this prospect<ul><li>**Note**: Information about a prospect's campaign association is returned in a `<campaign>` node in the XML response. However, updates to campaign associations are made by providing campaign_id=`<campaign_id>` during an `<UPDATE>` request. See [XML Response Formats](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/prospects-v4.md#xml-response-format) in [Prospects](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/prospects-v4.md) for more details.</li></ul> |
| **`salutation`**          | string    |          | X        | Prospect's formal prefix.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **`first_name`**          | string    |          | X        | Prospect's first name.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **`last_name`**           | string    |          | X        | Prospect's last name.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **`email`**               | string    | X        | X        | Prospect's email address.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **`password`**            | string    |          | X        | Prospect's password.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **`company`**             | string    |          | X        | Prospect's company.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **`prospect_account_id`** | integer   |          | X        | Prospect's account ID.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **`website`**             | string    |          | X        | Prospect's website URL.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **`job_title`**           | string    |          | X        | Prospect's job title.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **`department`**          | string    |          | X        | Prospect's department.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **`country`**             | string    |          | X        | Prospect's country.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **`address_one`**         | string    |          | X        | Prospect's address, line 1.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **`address_two`**         | string    |          | X        | Prospect's address, line 2.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **`city`**                | string    |          | X        | Prospect's city.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **`state`**               | string    |          | X        | Prospect's US state.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **`territory`**           | string    |          | X        | Prospect's territory.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **`zip`**                 | string    |          | X        | Prospect's postal code.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **`phone`**               | string    |          | X        | Prospect's phone number.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **`fax`**                 | string    |          | X        | Prospect's fax number.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **`source`**              | string    |          | X        | Prospect's source.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **`annual_revenue`**      | string    |          | X        | Prospect's annual revenue.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **`employees`**           | string    |          | X        | Prospect's number of employees.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **`industry`**            | string    |          | X        | Prospect's industry.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **`years_in_business`**   | string    |          | X        | Prospect's number of years in business.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **`comments`**            | string    |          | X        | Comments about this prospect.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **`notes`**               | string    |          | X        | Notes about this prospect<ul><li>**Note**: Available for export, but only exported if selected via `fields` parameter specified in export `create` request.</li></ul>                                                                                                                                                                                                                                                                                            |
| **`score`**               | integer   |          | X        | Prospect's score.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **`grade`**               | string    |          |          | Prospect's letter grade<ul><li>**Note**: Available for export, but only exported if selected via `fields` parameter specified in export `create` request.</li></ul>                                                                                                                                                                                                                                                                                              |
| **`last_activity_at`**    | timestamp |          |          | Time stamp of this prospect's latest visitor activity; Time is reported in API user's preferred timezone.                                                                                                                                                                                                                                                                                                                                                        |
| **`recent_interaction`**  | string    |          |          | Describes the prospect's most recent interaction with Account Engagement **(Not available for V3/V4 export)**.                                                                                                                                                                                                                                                                                                                                                   |
| **`crm_lead_fid`**        | string    |          |          | Prospect's lead ID in a supported CRM system.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **`crm_contact_fid`**     | string    |          |          | Prospect's contact ID in a supported CRM system.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **`crm_owner_fid`**       | string    |          |          | Prospect's owner ID in a supported CRM system.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **`crm_account_fid`**     | string    |          |          | Account ID in a supported CRM system.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **`crm_last_sync`**       | timestamp |          |          | Last time this prospect was synced with a supported CRM system.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **`crm_url`**             | string    |          |          | URL to view the prospect within the CRM system **(Not available for V3/V4 export)**.                                                                                                                                                                                                                                                                                                                                                                             |
| **`is_do_not_email`**     | boolean   |          | X        | If value is 1, prospect prefers not to be emailed.                                                                                                                                                                                                                                                                                                                                                                                                               |
| **`is_do_not_call`**      | boolean   |          | X        | If value is 1, prospect prefers not to be called.                                                                                                                                                                                                                                                                                                                                                                                                                |
| **`opted_out`**           | boolean   |          |          | If value is 1, prospect has opted out of marketing communications.                                                                                                                                                                                                                                                                                                                                                                                               |
| **`is_reviewed`**         | boolean   |          | X        | If value is 1, prospect has been reviewed.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **`is_starred`**          | boolean   |          | X        | If value is 1, prospect has been starred.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **`is_archived`**         | boolean   |          | X        | If value is 1, prospect has been archived.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **`created_at`**          | timestamp |          |          | Time prospect is created in Account Engagement; Time is reported in API user's preferred timezone.                                                                                                                                                                                                                                                                                                                                                               |
| **`updated_at`**          | timestamp |          |          | Last time prospect was updated in Account Engagement; Time is reported in API user's preferred timezone.                                                                                                                                                                                                                                                                                                                                                         |

### Additional prospect fields available for Export

When using the [v3 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v3/export-v3.md#prospect) or [v4 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/export-v4.md#prospect) to export prospects, the following prospect fields are selectable for export in addition to the [prospect fields](#prospect) listed above.

**Note**: The following fields are only available via the Export API and are only exported if selected via `fields` parameter specified in export `create` request.

| Field Name                       | Data Type | Description                                                                                                                                                                                                      |
| -------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`converted_at`**               | timestamp | Time when prospect was converted from visitor; Time is reported in API user's preferred timezone                                                                                                                 |
| **`converted_from_object_type`** | string    | Type of object associated with visitor activity that resulted in prospect being converted from visitor. Supported values include 'Form', 'FormHandler', 'LandingPage', 'MultivariateTestVariation', and 'Video'. |
| **`converted_from_object_name`** | string    | Name of object associated with visitor activity that resulted in prospect being converted from visitor.                                                                                                          |
| **`do_not_sell`**                | boolean   | Indicates whether the visitor recorded an activity with the Global Privacy Control Header enabled.                                                                                                               |
| **`is_email_hard_bounced`**      | boolean   | if value is 1, prospect email address has hard bounced.                                                                                                                                                          |
| **`email_bounced_at`**           | timestamp | Time when prospect email address hard bounced; Time is reported in API user's preferred timezone.                                                                                                                |
| **`email_bounced_reason`**       | string    | Reason why prospect email address hard bounced.                                                                                                                                                                  |
| **`first_assigned_at`**          | timestamp | Time prospect was first assigned to a user; Time is reported in API user's preferred timezone.                                                                                                                   |
| **`first_activity_at`**          | timestamp | Time when first visitor activity occurred for this prospect; Time is reported in API user's preferred timezone.                                                                                                  |
| **`first_referrer_url`**         | string    | First referrer's URL.                                                                                                                                                                                            |
| **`first_referrer_type`**        | string    | First referrer's vendor and type (such as 'Google Natural Search').                                                                                                                                              |
| **`first_referrer_query`**       | string    | First referrer's search query.                                                                                                                                                                                   |
| **`campaign_parameter`**         | string    | Prospect's campaign parameter utm_campaign from Google Analytics.                                                                                                                                                |
| **`medium_parameter`**           | string    | Prospect's medium parameter utm_medium from Google Analytics.                                                                                                                                                    |
| **`source_parameter`**           | string    | Prospect's source parameter utm_source from Google Analytics.                                                                                                                                                    |
| **`content_parameter`**          | string    | Prospect's content parameter utm_content from Google Analytics.                                                                                                                                                  |
| **`term_parameter`**             | string    | Prospect's term parameter utm_term from Google Analytics.                                                                                                                                                        |
| **`created_by`**                 | integer   | Account Engagement ID for the user who created this object.                                                                                                                                                      |
| **`updated_by`**                 | integer   | Account Engagement ID for the user who last updated this object.                                                                                                                                                 |

## Prospect Account

**Note:** Prospect account fields are fully customizable. To get the
most accurate field metadata for your Account Engagement business unit, use the
describe operation on the prospectAccount API endpoint.

| Field Name | Data Type | Required | Editable | Description                                    |
| ---------- | --------- | -------- | -------- | ---------------------------------------------- |
| **`id`**   | integer   | X        |          | Account Engagement ID of the prospect account. |
| **`name`** | string    | X        |          | The name of the prospect account.              |

### Additional prospect account fields available for Export

When using the [v3 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v3/export-v3.md#prospect-account) or [v4 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/export-v4.md#prospect-account) to export prospect account, the following fields are selectable for export in addition to the [prospect account fields](#prospect-account) listed above.

**Note**: The following fields are only available via the Export API and are only exported if selected via `fields` parameter specified in export `create` request.

| Field Name       | Data Type | Description                                                      |
| ---------------- | --------- | ---------------------------------------------------------------- |
| **`created_by`** | integer   | Account Engagement ID for the user who created this object.      |
| **`updated_by`** | integer   | Account Engagement ID for the user who last updated this object. |

## Tag

| Field Name       | Data Type | Required | Editable | Description                                                                                   |
| ---------------- | --------- | -------- | -------- | --------------------------------------------------------------------------------------------- |
| **`id`**         | integer   | X        |          | Account Engagement ID for this tag.                                                           |
| **`name`**       | string    |          |          | Tag's name.                                                                                   |
| **`created_at`** | timestamp |          |          | Time tag is created in Account Engagement. Time is reported in API user's preferred timezone. |
| **`updated_at`** | timestamp |          |          | Last time tag was updated. Time is reported in API user's preferred timezone.                 |

## Tag Object

| Field Name       | Data Type | Required | Editable | Description                                                                                                      |
| ---------------- | --------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| **`id`**         | integer   | X        |          | Account Engagement ID of the tag object.                                                                         |
| **`tag_id`**     | integer   |          |          | The Account Engagement ID of the tag.                                                                            |
| **`type`**       | string    |          |          | The type of object associated with the tag.                                                                      |
| **`object_id`**  | integer   |          |          | The Account Engagement ID of the object.                                                                         |
| **`created_at`** | timestamp |          |          | Time tag is associated with the object in Account Engagement. Time is reported in API user's preferred timezone. |

## User

| Field Name       | Data Type | Required | Editable | Description                                                                                              |
| ---------------- | --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| **`id`**         | integer   | X        |          | Account Engagement ID of the user.                                                                       |
| **`email`**      | string    |          |          | User's email address.                                                                                    |
| **`first_name`** | string    |          |          | User's first name.                                                                                       |
| **`last_name`**  | string    |          |          | User's last name.                                                                                        |
| **`job_title`**  | string    |          |          | User's job title                                                                                         |
| **`role`**       | string    |          |          | User's role.                                                                                             |
| **`created_at`** | timestamp |          |          | Time user is created in Account Engagement. Time is reported in the API user's preferred timezone.       |
| **`updated_at`** | timestamp |          |          | Last time user was updated in Account Engagement. Time is reported in the API user's preferred timezone. |

## Visit

| Field Name                       | Data Type | Required | Editable | Description                                                                                           |
| -------------------------------- | --------- | -------- | -------- | ----------------------------------------------------------------------------------------------------- |
| **`id`**                         | integer   |          |          | Account Engagement ID for this visit.                                                                 |
| **`visitor_id`**                 | integer   |          |          | Account Engagement ID for the associated visitor.                                                     |
| **`prospect_id`**                | integer   |          |          | Account Engagement ID for the associated prospect.                                                    |
| **`visitor_page_view_count`**    | integer   |          |          | Number of page views for this visit.                                                                  |
| **`first_visitor_page_view_at`** | timestamp |          |          | Time of first page view for this visit. Time is reported in API user's preferred timezone             |
| **`last_visitor_page_view_at`**  | timestamp |          |          | Time of last page view for this visit. Time is reported in API user's preferred timezone.             |
| **`duration_in_seconds`**        | integer   |          |          | Length of this visit.                                                                                 |
| **`campaign_parameter`**         | string    |          |          | Visit's campaign parameter utm_campaign from Google Analytics.                                        |
| **`medium_parameter`**           | string    |          |          | Visit's medium parameter utm_medium from Google Analytics.                                            |
| **`source_parameter`**           | string    |          |          | Visit's source parameter utm_source from Google Analytics.                                            |
| **`content_parameter`**          | string    |          |          | Visit's content parameter utm_content from Google Analytics.                                          |
| **`term_parameter`**             | string    |          |          | Visit's term parameter utm_term from Google Analytics.                                                |
| **`created_at`**                 | timestamp |          |          | Time visit is created in Account Engagement. Time is reported in API user's preferred timezone.       |
| **`updated_at`**                 | timestamp |          |          | Last time visit was updated in Account Engagement. Time is reported in API user's preferred timezone. |

## Visitor

| Field Name               | Data Type | Required | Editable | Description                                                                                             |
| ------------------------ | --------- | -------- | -------- | ------------------------------------------------------------------------------------------------------- |
| **`id`**                 | integer   | X        |          | Account Engagement ID for this visitor.                                                                 |
| **`page_view_count`**    | integer   |          |          | Number of page views by this visitor.                                                                   |
| **`ip_address`**         | string    |          |          | Visitor's IP address.                                                                                   |
| **`hostname`**           | string    |          |          | Visitor's hostname.                                                                                     |
| **`campaign_parameter`** | string    |          |          | Visitor's campaign parameter utm_campaign from Google Analytics                                         |
| **`medium_parameter`**   | string    |          |          | Visitor's medium parameter utm_medium from Google Analytics.                                            |
| **`source_parameter`**   | string    |          |          | Visitor's source parameter utm_source from Google Analytics.                                            |
| **`content_parameter`**  | string    |          |          | Visitor's content parameter utm_content from Google Analytics                                           |
| **`term_parameter`**     | string    |          |          | Visitor's term parameter utm_term from Google Analytics.                                                |
| **`created_at`**         | timestamp |          |          | Time visitor is created in Account Engagement. Time is reported in API user's preferred timezone.       |
| **`updated_at`**         | timestamp |          |          | Last time visitor was updated in Account Engagement. Time is reported in API user's preferred timezone. |

## Additional Visitor Fields Available for Export

When using either the [v3 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v3/export-v3.md) or the [v4 Export API](https://developer.salesforce.com/docs/marketing/pardot/guide/v4/export-v4.md) to export visitors, the following prospect fields are selectable for export in addition to the [Visitor fields](#visitor) listed earlier.

| Field Name        | Data Type | Description                                                                                        |
| ----------------- | --------- | -------------------------------------------------------------------------------------------------- |
| **`do_not_sell`** | boolean   | Indicates whether the visitor recorded an activity with the Global Privacy Control Header enabled. |

## Visitor Activity

| Field Name                           | Data Type | Required | Editable | Description                                                                                                                                                                                                                      |
| ------------------------------------ | --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`id`**                             | integer   | X        |          | Account Engagement ID for this visitor activity                                                                                                                                                                                  |
| **`prospect_id`**                    | integer   |          |          | Account Engagement ID for the associated prospect                                                                                                                                                                                |
| **`visitor_id`**                     | integer   |          |          | Account Engagement ID for the associated visitor                                                                                                                                                                                 |
| **`type`**                           | integer   |          |          | Visitor activity's type number. See the [listing that follows](#visitor-activity-types).                                                                                                                                         |
| **`type_name`**                      | string    |          |          | Visitor activity's type name. See the [listing that follows](#visitor-activity-types).                                                                                                                                           |
| **`details`**                        | string    |          |          | Details about this visitor activity. Examples include<ul><li>The name of the object associated with this activity.</li><li>The search phrase used in a site search query.</li><li>Others as your needs require.</li></ul>        |
| **`email_id`**                       | integer   |          |          | Account Engagement ID of the email associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has an email associated with it.</li></ul>                                            |
| **`email_template_id`**              | integer   |          |          | Account Engagement ID of the email template associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has an email associated with it.</li></ul>                                   |
| **`list_email_id`**                  | integer   |          |          | Account Engagement ID of the list email associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has an email associated with it.</li></ul>                                       |
| **`form_id`**                        | integer   |          |          | Account Engagement ID of the form associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a form associated with it.</li></ul>                                               |
| **`form_handler_id`**                | integer   |          |          | Account Engagement ID of the form handler associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a form handler associated with it.</li></ul>                               |
| **`site_search_query_id`**           | integer   |          |          | Account Engagement ID of the site search query associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a site search query associated with it.</li></ul>                     |
| **`landing_page_id`**                | integer   |          |          | Account Engagement ID of the landing page associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a landing page associated with it.</li></ul>                               |
| **`paid_search_ad_id`**              | integer   |          |          | Account Engagement ID of the paid search ad associated with this visitor activity. <ul><li>**Note:** This node appears only if this visitor activity has a paid search ad associated with it.</li></ul>                          |
| **`multivariate_test_variation_id`** | integer   |          |          | Account Engagement ID of the multivariate test variation associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a multivariate test variation associated with it.</li></ul> |
| **`file_id`**                        | integer   |          |          | Account Engagement ID of the file associated with this visitor activity.<ul><li>**Note:** This node appears only if this visitor activity has a file associated with it.</li></ul>                                               |
| **`custom_redirect_id`**             | integer   |          |          | Account Engagement ID of the custom redirect associated with this visitor activity. **Note:** This node appears only if this visitor activity has a custom redirect associated with it.                                          |
| **`campaign`**                       | object    |          |          | Campaign information including id, name, and cost. **(Not available for V3/V4 export)**.                                                                                                                                         |
| **`created_at`**                     | timestamp |          |          | Time that visitor activity occurred. Time is reported in API user's preferred timezone.                                                                                                                                          |
| **`updated_at`**                     | timestamp |          |          | Time that visitor activity update occurred. Time is reported in API user's preferred timezone.                                                                                                                                   |

### Visitor Activity Types

Visitor Activities have the following values for
`type`.

- 1 - Click
- 2 - View
- 3 - Error
- 4 - Success
- 5 - Session (Omitted from Synchronous and Export endpoints)
- 6 - Sent
- 7 - Search
- 8 - New Opportunity
- 9 - Opportunity Won
- 10 - Opportunity Lost
- 11 - Open
- 12 - Unsubscribe Page
- 13 - Bounced
- 14 - Spam Complaint
- 15 - Email Preference Page
- 16 - Resubscribed
- 17 - Click (Third Party)
- 18 - Opportunity Reopened
- 19 - Opportunity Linked
- 20 - Visit
- 21 - Custom URL click
- 22 - Olark Chat
- 23 - Invited to Webinar
- 24 - Attended Webinar
- 25 - Registered for Webinar
- 26 - Social Post Click
- 27 - Video View
- 28 - Event Registered
- 29 - Event Checked In
- 30 - Video Conversion
- 31 - UserVoice Suggestion
- 32 - UserVoice Comment
- 33 - UserVoice Ticket
- 34 - Video Watched (≥ 75% watched)
- 35 - Indirect Unsubscribe Open
- 36 - Indirect Bounce
- 37 - Indirect Resubscribed
- 38 - Opportunity Unlinked
- Other - Unknown

## Visitor Page View

| Field Name       | Data Type | Required | Editable | Description                                                                 |
| ---------------- | --------- | -------- | -------- | --------------------------------------------------------------------------- |
| **`id`**         | integer   |          |          | Account Engagement ID for this visitor page view.                           |
| **`url`**        | string    |          |          | Page view. URL                                                              |
| **`title`**      | string    |          |          | Page title.                                                                 |
| **`created_at`** | timestamp |          |          | Time page view occurred. Time is reported in API user's preferred timezone. |

## Visitor Referrer

| Field Name     | Data Type | Required | Editable | Description                                      |
| -------------- | --------- | -------- | -------- | ------------------------------------------------ |
| **`id`**       | integer   | X        |          | Account Engagement ID for this visitor referrer. |
| **`referrer`** | string    |          |          | Referrer's URL.                                  |
| **`vendor`**   | string    |          |          | Referrer's vendor (such as 'Google' or 'Yahoo'). |
| **`type`**     | string    |          |          | Referrer's type (such as 'Natural Search').      |
| **`query`**    | string    |          |          | Referrer's search query.                         |
