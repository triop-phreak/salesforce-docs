---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a829c07be5e71c6a5cd2698e0eb621d61521c4282c4087e96a6bc828973aee98
title: pages Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-gridlayout-widgets-pages-properties.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-gridlayout-widgets-pages-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 478779c44cd46fea557d8a0e998a10096dde929f93b0f7f03e22b493ed344587
products:
  - CRM Analytics
---

# pages Properties

The `pages` key contains properties that determine the placement of each widget in the dashboard layout. Currently, the Dashboard Designer supports only one page for each layout.

| Property Name | Type   | Details                                                                                                                                                                         |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | String | Label of the page in the dashboard layout. Included in the Dashboard Designer's user interface.                                                                                 |
| `name`        | String | ID of the page in the dashboard layout. Not included in the Dashboard Designer's user interface.                                                                                |
| `widgets`     | Array  | Contains properties that determine the height and width of each widget, and where it's placed on the dashboard layout. Not included in the Dashboard Designer's user interface. |

- **[widgets Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-gridlayout-widgets-properties.md)**


    The `widgets` key contains properties that determine the height and width of each widget, and where it's placed on the dashboard layout. Because the Dashboard Designer uses a grid, you specify the properties in terms of rows and columns. For example, you specify the number of columns to determine the width of a widget.
