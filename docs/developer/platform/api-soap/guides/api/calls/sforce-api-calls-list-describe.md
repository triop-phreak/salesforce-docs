---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93df9992d549c88637bacfd7dcf3329c750e39647e97eeca7b2cb58c4f0cebda
title: Describe Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-list-describe.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-list-describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01ee37606481e2e68cbb2e0c6df7ed2b1f19b9da7bd0a350f1689d0acfde6b2
products:
  - Salesforce Platform
---

# Describe Calls

Lists supported describe calls in the API.

This table lists supported describe calls in the API in alphabetical order, and provides a brief description for each. Click a call name to see syntax, usage, and more information for that call.

**note:** For a list of Apex-related calls, see [Apex-Related Calls](https://developer.salesforce.com/docs/platform/api/guide/call-apex-list.md), for a list of core calls, see [Core Calls](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-list.md), and for a list of utility calls, see [Utility Calls](https://developer.salesforce.com/docs/platform/api/utils/utility-calls.md).

| Call                                                                                   | Description                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`describeAllTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describealltabs.md)                             | Returns information about all the tabs—including Lightning page tabs—available to the logged-in user, regardless of whether the user has chosen to hide tabs in his own user interface via the All Tabs (**+**) tab customization feature. |
| [`describeAppMenu()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeappmenu.md)                             | Retrieves metadata about items either in the Salesforce mobile app navigation menu or the Salesforce dropdown app menu.                                                                                                                    |
| [`describeApprovalLayout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeapprovallayout.md)               | Retrieves metadata about approval layouts for the specified object type.                                                                                                                                                                   |
| [`describeAvailableQuickActions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeavailablequickactions.md) | In API version 28.0, describes details about actions available for a specified parent. In API version 29.0 and greater, describes details about actions available for a specified context.                                                 |
| [`describeCompactLayouts()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecompactlayouts.md)               | Retrieves metadata about compact layouts for the specified object type.                                                                                                                                                                    |
| `describeDataCategoryGroups()`                                                         | Retrieves available category groups for entities specified in the request.                                                                                                                                                                 |
| `describeDataCategoryGroupStructures()`                                                | Retrieves available category groups along with their data category structure for entities specified in the request.                                                                                                                        |
| `describeGlobal()`                                                                     | Retrieves a list of available objects for your organization’s data.                                                                                                                                                                        |
| [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md)                     | Returns information about both objects and themes available to the current logged-in user.                                                                                                                                                 |
| `describeKnowledge()`                                                                  | Retrieves the Knowledge language settings in the organization.                                                                                                                                                                             |
| [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout.md)                               | Retrieves metadata about page layouts for the specified object type.                                                                                                                                                                       |
| [`describePrimaryCompactLayouts()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeprimarycompactlayouts.md) | Retrieves metadata about the primary compact layout for each of the specified object types.                                                                                                                                                |
| [`describeQuickActions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describequickactions.md)                   | Retrieves details about specified actions.                                                                                                                                                                                                 |
| [`describeSearchScopeOrder()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder.md)           | Retrieves an ordered list of objects in the logged-in user’s default global search scope, including any pinned objects in the user’s search results page.                                                                                  |
| [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobject.md)                             | Retrieves metadata (field list and object properties) for the specified object type. Superseded by `describeSObjects()`.                                                                                                                   |
| [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md)                           | An array-based version of describeSObject.                                                                                                                                                                                                 |
| [`describeSoftphoneLayout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoftphonelayout.md)             | Describes one or more softPhone layouts created for an organization.                                                                                                                                                                       |
| `describeSoqlListViews()`                                                              | Retrieves the SOQL query and other information about a list view.                                                                                                                                                                          |
| [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.md)                                   | Returns information about the standard and custom apps available to the logged-in user, as listed in the Lightning Platform app menu at the top of the page.                                                                               |
| [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.md)                                 | Returns information about themes available to the current logged-in user.                                                                                                                                                                  |

## Samples

The samples in this section are based on the enterprise WSDL file. They assume that you have already imported the WSDL file and created a connection. To learn how to do so, see the [Quick Start](https://developer.salesforce.com/docs/platform/api/quickstart/sforce-api-quickstart-steps.md) tutorial.
