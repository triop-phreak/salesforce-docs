---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44fe55089d2932637bdc9b3fe953d99bdb1eb9784fda03c30349af81ade5b9bb
title: Data Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_select_record_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_select_record_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 181e8a1b5b8739d32a1a8aae437e6186c3f18f24af8b0d368d272c708507d52a
description: Learn how you can use object rules and filters to select the most relevant records for your mobile workforce.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Data Selection

Learn how you can use object rules and filters to select the most relevant records for your mobile workforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_important.png)

Important Selecting briefcase data also performs access checks to ensure that users see only the records that they have access to. And if a user doesn’t have access to the field used to define a dataset, then that user can’t access any records for that dataset.

## Briefcase Rules: Objects

Use object rules to configure which objects are included in your briefcase and how the objects’ records are related to each other.

To add a top-level object rule, click the **+** button next to Object Rules. To add a related object rule, select its top-level object rule in the left pane, click **Add Related Object**, then select a related object from the picklist of Related Lists or Field Lookups. Only allowed related objects are visible in the related objects picklist.

Each item in the related objects picklist has two lines in its label. For related lists, the first line is the relationship name and the second line is the object name. For field lookups, the first line is the lookup field on the current object and the second line is the object name.

![Related object dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_related_object_list_236.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_note.png)

Note Depending on the relationship between objects, the same object can appear multiple times in the related object’s list.

Filters

In each object rule, use filters to specify which records from the object to include in the briefcase.

If you add multiple filters, use the **Filter Logic** field to specify how you want the filters to be evaluated together. Filters are numbered sequentially: 1, 2, 3, and so on. Filter logic operators include AND and OR. To specify how you want the filters to be evaluated, enter a statement in the **Filter Logic** field using the filter numbers and operators.

For example:

- To find records that match two filters, enter 1 AND 2.
- To find records that match at least one of two filters, enter 1 OR 2.
- To find records that match both filter 1 and filter 2, or filter 3, enter (1 AND 2) OR 3.

Results Settings

In each object rule, use the results settings to determine how many records are returned by each object rule and how the records are ordered.

- Filter by Owner: Select whether all of the object’s records are included, or only records owned by the user creating the briefcase.
- Maximum Records Returned: Enter a number to limit the number of records returned by an object rule. The values that you set can help you stay within the briefcase’s record limits.
- Order By: Select which field to order records by.
- Sort By: Select whether to order records by descending or ascending.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_note.png)

Note Order By and Sort By are available only for top-level object rules.

Relative Date Filters

Relative date filters are useful when setting up a briefcase that makes a specific date range of service appointments available to your field service agents. These filters are also useful when assigning your users’ events or tasks for the next day.

![Relative Date Time Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_name_relative_date.png)

Relative Time: This, Next, Last (1). Relative Time Value and Unit (2).

You can address these scenarios by selecting a relative date filter that offers a series of date and time choices based on the current date. For example, if you want all service appointments created next month based on the Scheduled Start field and the current month is November, you get all service appointments for December. And if it’s Thursday, users assigned event objects for the next day get all events scheduled for Friday.

You can filter records based on the relative time and date unit. A partial listing of date units includes day, week, month, year, fiscal quarter, and fiscal year. You can use the date units with these relative time elements: This, Next, and Last.

If you want the precise dates for a particular record object but not a period or range, use the absolute date and time filter. Absolute dates use a GMT time value.

## Briefcase Rules: Custom Metadata

If you have custom metadata types available, you can optionally add custom metadata rules to your briefcase. For example, add a custom metadata rule to your briefcase to support a Field Service Mobile Flow in the Salesforce Field Service mobile app.

To add a custom metadata rule, click the **+** button next to Briefcase Rules, click **Custom Metadata**, then select the custom metadata type that you want to add. To remove a custom metadata rule from a briefcase, select the rule in the left pane, then click **Remove**.

You can only add or remove custom metadata rules in a briefcase. You don’t configure any filters on a custom metadata rule. All records associated with a custom metadata rule are returned, up to a limit of 500 records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/images/icon_important.png)

Important For more information on briefcase rule limits and supported objects, fields, and filters, see [Limits and Considerations](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_limits_considerations.htm&release=264.0.0&type=5 "As you create and work with offline briefcases, note these considerations and limits.").

#### See Also

- [Related Object Rules](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_related_record_priming.htm&release=264.0.0&type=5 "To give your briefcase users access to related records across different objects, set up related object rules.")