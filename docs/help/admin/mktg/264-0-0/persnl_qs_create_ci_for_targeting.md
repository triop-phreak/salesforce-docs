---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a16387ec984ba101b95a4fadf022772faceee8a0ea835c2d83c59bb0e20906aa
title: Create Calculated Insights for Targeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_create_ci_for_targeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_create_ci_for_targeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d6ec011559bfe05e1a7d379884a67d490d844a34ebdc609ee45781c7c2e807
description: Calculated Insights can streamline your personalization strategy for rules-based recommenders and recommendation filters. For example, add a calculated insight to your item data graph to identify most viewed or most purchased products or to restrict products for certain recommendations.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create Calculated Insights for Targeting

Calculated Insights can streamline your personalization strategy for rules-based recommenders and recommendation filters. For example, add a calculated insight to your item data graph to identify most viewed or most purchased products or to restrict products for certain recommendations.

1. In Data Cloud, go to the Calculated Insights tab, and click **New**.
2. From the Data Space dropdown, select a data space.
    
    You can use only the data spaces that you have access to. Only the objects that are included in the data space are available to create a calculated insight.
3. Click **Calculated Insight**.
4. Click **Use SQL Authoring** and click **Next**.
5. Enter the calculated insight name.
    
    The Calculated Insight API Name field is auto-filled.
6. Enter the new insight SQL query expression.
    
    The SQL statement character limit is 131,021.
    
    1. When your insight includes currency measures, you must use the `TRY_CONVERT_CURRENCY` function.
    
    1. Use the NOW function to define a relative time window and the SECOND\_ADD and SECOND\_ADD functions to create more granular time period logic. See [Supported SQL Statements for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_aggregates.htm&type=5&language=en_US).
7. To check whether your SQL expression is valid, click **Check Syntax**.
    
    If it isn’t valid, you can’t continue.
    
    ![Image showing the New Calculated Insight screen with an SQL query and the Check Syntax option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_qs_creating_calculated_insight_using_SQL.png)
8. Click **Activate**.
9. From the Schedule dropdown, select a schedule.
10. Select the start date and time of the schedule.
11. Click **Enable**.

#### See Also

- [_Salesforce Help:_ Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US)