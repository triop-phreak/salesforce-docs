---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 169cab89b418d2a4ca6afd10bce9142da1bb93572db3155e0184c5e2c6ec4833
title: $Organization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-organization.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-organization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a8e98e0a8823e35b68496e9681acc6523d4c2f623f457978c6ddd55f95418af
products:
  - Salesforce Platform
---

# $Organization

A global merge field type to use when referencing information about your company profile. Use organization merge fields to reference your organization’s city, fax, ID, or other details.

## Usage

Use dot notation to access your organization’s information. For example:

```visualforce
{!$Organization.Street}
{!$Organization.State}
```

The organization merge fields get their values from whatever values are currently stored as part of your company information in Salesforce.

Note that `{!$Organization.UiSkin}` is a picklist value, and so should be used with picklist functions such as `ISPICKVAL()` in custom fields, validation rules, Visualforce expressions, flow formulas, process formulas, and workflow rule formulas.

## Example

Values accessible using the `$Organization` global variable include:

```visualforce
{!$Organization.Id}
{!$Organization.Name}
{!$Organization.Division}
{!$Organization.Street}
{!$Organization.City}
{!$Organization.State}
{!$Organization.PostalCode}
{!$Organization.Country}
{!$Organization.Fax}
{!$Organization.Phone}
{!$Organization.GoogleAppsDomain}
{!$Organization.UiSkin}

```

