---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37b0c755649c37718742b53b139a4bbb3a4350174815edd8b9e582599bfe8e30
title: SimpleFilterPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/simplefilterpart.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/simplefilterpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa257ee6343062e6153142ee4100b6f81fc83ad0a687135475a668881175fdef
products:
  - Marketing Cloud Engagement
---
# SimpleFilterPart

The `SimpleFilterPart` object represents a single condition of an SQL WHERE clause.

## Properties

| Name             | Data Type                             | Description                                                                                                                                                                                                                                                                                      |
| ---------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DateValue`      | Array of DateTime objects             | Holds an array of dates used to filter the result of a Retrieve call. The response is in Central No Daylight time, but the DateValue on a filter can specify a timezone offset. For example, 2017-06-01T01:00:00.000-05:00. The DateValue can’t return milliseconds.                             |
| `Property`       | String                                | Property filtered on before SQL operator.                                                                                                                                                                                                                                                        |
| `SimpleOperator` | [SimpleOperators](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/simpleoperators.md) | Values to use in simple operator under a simple filter part. Valid values include:<ul><li>equals</li><li>notEquals</li><li>greaterThan</li><li>lessThan</li><li>isNotNull</li><li>isNull</li><li>greaterThanOrEqual</li><li>lessThanOrEqual</li><li>between</li><li>IN</li><li>like</li></ul>    |
| `Value`          | ArrayOfString                         | Defines value to be used in filter or other object. In filters, the BETWEEN operator requires two Values. IN can handle multiple Values. All other operators require only one Value. isNull and isNotNull ignores any supplied values and don't return an error. Use DateValue for date filters. |

## Related Items

- [Retrieve All Lists a Subscriber is On](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_lists_a_subscriber_is_on.md "Retrieving_All_Lists_a_Subscriber_is_On")
- [Retrieve All Subscribers on a List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_subscribers_on_a_list.md "Retrieving_All_Subscribers_on_a_List")
- [Retrieve the Results of an Import](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_results_of_an_import.md "Retrieving_the_Results_of_an_Import")
