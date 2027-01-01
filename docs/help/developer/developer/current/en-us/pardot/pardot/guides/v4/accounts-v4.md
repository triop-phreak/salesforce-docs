---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b78efff836c030f5cb25ca8d1e954721813e013dd22740d195830cc7d41e5dc5
title: Account Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v4/accounts-v4.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/accounts-v4.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8811b98580bf3c7cc59188d4457f0f7093c0065adf32c22f1ee7ea73166a26d
products:
  - Marketing Cloud Account Engagement
---
# Account Object

Use the account resource to learn about the current user's Account Engagement instance, such as the address, website URL, and account level. Learn more about accounts in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_admin_account_settings_reference.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Account Resources

| Resource Name                 | Operation | Description                                                                     |
| :---------------------------- | :-------- | :------------------------------------------------------------------------------ |
| [Account Read](#account-read) | `GET`     | Request information about the Account Engagement instance for the current user. |

## Account Read

Request information about the Account Engagement instance for the current user.

### URI

```bash
/api/account/version/4/do/read/
```

### Example

Request information about the Account Engagement instance for the current user.

```bash
/api/account/version/4/do/read/
```

## XML Response

```xml
<rsp stat="ok" version="1.0">
    <account>
        <id>7298</id>
        <company>Company Name</company>
        <level>Pardot Account Level</level>
        <website>http://www.company-website.com</website>
        <vanity_domain>http://go.localhost.com</vanity_domain>
        <plugin_campaign_id>1</plugin_campaign_id>
        <tracking_code_template>[... Tracking code template ...]</tracking_code_template>
        <address1>1234 Any Street</address1>
        <address2>Suite 9876</address2>
        <city>Atlanta</city>
        <state>Georgia</state>
        <territory/>
        <zip>303</zip>
        <country>United States</country>
        <phone>555-555-1234</phone>
        <fax/>
        <created_at>2008-03-26 09:42:51</created_at>
        <updated_at>2016-11-10 15:06:33</updated_at>
    </account>
</rsp>
```

| **Tag**     | **Description**                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<account>` | Parent tag. Contains information about the current user's Account Engagement instance. For more information about account fields, see [Account](https://developer.salesforce.com/docs/marketing/pardot/object-field-reference.md#account). |
