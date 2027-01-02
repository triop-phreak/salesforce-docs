---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45aa6f1fd1cf738e3ae4fbf72036c4d86abac2eeda87df924bd3298ef7c9d443
title: mv_to_string()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-string-mts.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-string-mts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 402151a796bed7e2091753d286ea8ac74f6873f2dccb8bca809836d2be388fad
products:
  - CRM Analytics
---

# mv_to_string()

Converts multivalue fields to string fields.

## Syntax

`mv_to_string`(_multivalue_column_name_, _delimeter_)

| Parameter                | Description                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| _multivalue_column_name_ | Name of the multivalue field to be converted to a string.                                                |
| _delimiter_              | Optional. The characters used to delimit values in the converted string. Maximum length is 2 characters. |

## Usage

Returns an alphabetically-sorted, delimited string representation of a multivalue field. The default delimiter is a comma followed by a space (, ).

`mv_to_string()` applies to non-grouped streams only. You can run filtering or grouping on a multivalue field post-projection.

To enable multivalue fields, you must select the **Enable indexing of multivalue fields in Analytics** preference in Setup. If you run `mv_to_string()` without the preference selected, the function returns the first value in the first field only.

1.  From Setup, enter `Analytics` in the Quick Find box.
2.  Select **Settings** from the list of Analytics options.
3.  In Settings, click the checkbox for **Enable indexing of multivalue fields in CRM Analytics**.

## Example

This query returns values of the `Accounts Team` as a string delimited by a comma and space, in alphabetical order.

```nolang
q = load "account;
q = foreach q generate 'Name' as 'Account', mv_to_string('Account_Team') as 'Account Team';
```

| Account         | Account Team                              |
| --------------- | ----------------------------------------- |
| Acme            | Fred Williamson, Hank Chen, Sarah Vasquez |
| DTC Electronics | Brian Alison, Tessa McNaley               |
| Salesforce      | Nadia Smith                               |

## Example

This query returns the values of `Accounts Team` as a string delimited by two semicolons (;;) in alphabetical order.

```nolang
q = load "account";
q = foreach q generate 'Name' as 'Account', mv_to_string('Account_Team', ";;") as 'Account Team';
```

| Account         | Account Team                              |
| --------------- | ----------------------------------------- |
| Acme            | Fred Williamson;;Hank Chen;;Sarah Vasquez |
| DTC Electronics | Brian Alison;;Tessa McNaley               |
| Salesforce      | Nadia Smith                               |

**See Also**

- [Multivalue Field](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/concept/bi-saql-multivalue.md)
