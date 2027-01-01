---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7927f6082a125f8f069c6a331c3375343a1aa245cc40e55726e3b804b94394aa
title: Email Click Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v4/batch-email-clicks-v4.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/batch-email-clicks-v4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874d8bdc46169cd9c2d30ba9891b0a7f4a4cf092adcd9ca17928962f60631929
products:
  - Marketing Cloud Account Engagement
---
# Email Click Object

Account Engagement emails can contain links to download files. Use email click resources to learn more about how your prospects interact with the email links. Learn more about email clicks in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_list_email_report_metrics.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Email Click Resources

| Resource Name                             | Operation | Description                                                                   |
| :---------------------------------------- | :-------- | :---------------------------------------------------------------------------- |
| [Email Clicks Query](#email-clicks-query) | `GET`     | Request information for the email clicks that matches the specified criteria. |

## Email Clicks Query

Request information for email clicks that match the specified criteria. You can specify the email clicks and the fields to request. A maximum of 200 are returned.

### URI

```bash
/api/emailClick/version/4/do/query?...
```

### Parameters to Select Email Clicks

Use these parameters to specify which email clicks are returned. Parameters can be used in any combination and in any order unless otherwise specified.

**Notes:**

- Parameters must be URL-encoded.
- Dates and times must use [GNU Date Input Syntax](http://www.gnu.org/software/tar/manual/html_node/Date-input-formats.html) (`yyyy-mm-dd:hh:ss:mm`).
- For a full listing of email clicks fields see [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#email-clicks).

| Parameter                | Type      | Possible Values                                                                  | Description                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------ | --------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `created_after`          | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`,`<custom_time>`  | Request email clicks created after the specified time. **Example:** To request forms created in 2020, use `/api/emailClicks/version/4/do/query?created_after=2019-12-31 24:59:59`.                                                                                                                                                                                 |
| `created_before`         | `string`  | `today`, `yesterday`, `last_7_days`, `this_month`, `last_month`, `<custom_time>` | Request email clicks created _before_ the specified time. Doesn’t include email clicks created _at_ the specified time. **Example**: To request email clicks created before today (but not created today), use `/api/emailClicks/version/4/do/query?created_before=today`.                                                                                         |
| `id_greater_than`        | `integer` | Any positive integer                                                             | Request email clicks that have an Account Engagement ID greater than the specified number. **Example:** to request email clicks resulting from emails that were sent by the email list with Account Engagement ID 126xx, and that have an Account Engagement ID greater than 123, use `api/emailClick/version/4/do/query?id_greater_than=123&list_email_id=126xx`. |
| `list_email_id`          | `integer` | Any positive integer                                                             | Selects only email clicks generated by assets whose list email matches the specified Account Engagement ID. **Example:** to request email clicks from emails that were sent by the email list with Account Engagement ID 1263xx, use `/api/emailClick/version/4/do/query?list_email_id=1263xx`                                                                     |
| `drip_program_action_id` | `integer` | Any positive integer                                                             | Deprecated. Selects only email clicks generated by an engagement program action with the specified Account Engagement ID.                                                                                                                                                                                                                                          |
| `email_template_id`      | `integer` | Any positive integer                                                             | Selects only email clicks generated by the email template with the specified Account Engagement ID.                                                                                                                                                                                                                                                                |
| `tracker_redirect_id`    | `integer` | Any positive integer                                                             | Selects only email clicks generated by the tracker redirect with the specified Account Engagement ID.                                                                                                                                                                                                                                                              |

## XML Response

```xml
<rsp stat="ok" version="1.0">
 <result>
  <total_results>...</total_results>
  <emailClick>...</emailClick>
  <emailClick>...</emailClick>
  <emailClick>...</emailClick>
  ...
 </result>
</rsp>
```

| **Tag**           | **Description**                                                                                                                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<result>`        | Parent tag. Contains information about the email clicks that match the parameters specified in your query.                                                                                                                                      |
| `<total_results>` | Contains the number of email clicks selected by the query. **Note:** The query request returns a maximum of 200 email clicks. If your query matches more than 200 email clicks, you can make several requests to retrieve all matching records. |
| `<emailClick>`    | The information for a single email click. See [Email Clicks](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#email-clicks) in [Object Field References](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md).                                                                             |
