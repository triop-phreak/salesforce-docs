---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72a07ada3d5d5187dd30b936a7d9567a3ba5f5ba13f32aab854251fe3d697e62
title: DescribeAppMenuResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeappmenuresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeappmenuresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74013b7bdbebe7de5b119659e11ad7466161c8d608dcc27471313ac52cfd81cd
products:
  - Salesforce Platform
---

# DescribeAppMenuResult

The `describeAppMenu()` call returns a list of menu items contained in the specified menu type.

The following types are available in API version 29.0 and later.

| Name           | Type                  | Description                                                |
| -------------- | --------------------- | ---------------------------------------------------------- |
| `appMenuItems` | DescribeAppMenuItem[] | Array of one or more menu items in the selected menu type. |

## DescribeAppMenuItem

Each DescribeAppMenuItem object has these fields:

| Name      | Type            | Description                                                                                                                                                                                                                                                                                                                                                                                          |
| --------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `colors`  | DescribeColor[] | Array of color information used for the tab associated with the menu item.                                                                                                                                                                                                                                                                                                                           |
| `content` | string          | Information that helps build the menu item. Each menu item has a different type of content for this field. For example, the Salesforce app menu type could contain:<ul><li>FlexiPage—the ID of the Lightning page</li><li>Visualforce tab—the URL to the page, such as /apex/myApexPage.</li></ul>Menu items of types other than these don’t use this field.                                         |
| `icons`   | DescribeColor[] | Array of icon information used for the tab associated with the menu item.                                                                                                                                                                                                                                                                                                                            |
| `label`   | string          | The display label of the menu item.                                                                                                                                                                                                                                                                                                                                                                  |
| `name`    | string          | API name of the menu item.                                                                                                                                                                                                                                                                                                                                                                           |
| `type`    | string          | The type of menu item, and its subtype, if any. Possible values for the Salesforce app menu type are:<ul><li>Standard.Dashboards—Dashboards menu item</li><li>Standard.Feed—Chatter feed menu item</li><li>Standard.Today—the Today menu item</li><li>Standard.Tasks—Tasks menu item</li><li>Tab.apexPage—a Visualforce tab menu item</li><li>Tab.flexipage—a Lightning page tab menu item</li></ul> |
| `url`     | string          | The Salesforce URL the menu item should point to. For the Salesforce app menu type, this field is `null` for the Dashboards, Feed, Today, Tasks, and Lightning page menu items.                                                                                                                                                                                                                      |
