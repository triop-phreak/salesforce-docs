---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c952d8461d032e1821c940a6b4f337c840bd4ba785a08c72ba15ff490a96270
title: Add Filters to Explore Tableau Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_enable_tableau_views_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_enable_tableau_views_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 857c2ddf6e50b10108d0671073d2b1912aa9ddd3f6be8b84ab46d9a4f19a2b29
description: Add filters to explore Tableau content and unlock additional insights.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Filters to Explore Tableau Views

Add filters to explore Tableau content and unlock additional insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. Select the Tableau view and click the **Parameter** tab.
2. Click **Add Parameter**.
3. Click **Filter Field** and select a Tableau dimension field as the filter.
4. Add a name to **Parameter Name**.
5. Click **Value Type** then specify how to use values for the filter.
    1. Select Static to add static values.
    2. Select Dynamic to filter values using a CRM Analytics dashboard filter.
6. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example Dashboard stakeholders are asking to focus on the metrics for the city of San Diego in a Tableau sales view. Instead of updating in Tableau, you can add a static parameter while in CRM Analytics as a filter. ![Tableau sales overview dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter.png)

Follow steps 1 through 4 outlined at the beginning of this document to create the parameter.

Select **Static** in the Value Type menu, then type San Diego in the text field. Click **Save**.

![Static parameter values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_2.png)

The view is filtered with the city value San Diego.

![Tableau sales overview filtered by San Diego](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_3.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Only text strings are supported. The values must exist in the Tableau field and follow the field format.

To filter an array of values, separate each value with a comma, then click **Use values in an array**.

![Array with San Diego,Los Angeles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_4.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The first value is used in the filter if Use values in an array isn’t checked.

The view is filtered with the city values of San Diego and Los Angeles.

![Tableau sales overview filtered by San Diego and Los Angeles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_5.png)

Dashboard stakeholders are requesting to update the view as needed by customer segment. Add a filter to the CRM Analytics dashboard with customer segment values then set up a dynamic parameter that links the filter to the Tableau view.

![Customer segment in sales overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_6.png)

Create a custom query filter with display and values for customer segment.

![Customer segment filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_7.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Values must exist in the Tableau field and follow the field format.

Follow steps 1 through 4 outlined at the beginning of this document to create the parameter.

Select **Dynamic** in the Value Type menu, then select the filter query as the Data Source, the filter value as the New Value, and the filter interaction type. Click **Save**.

![Dynamic parameter values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_8.png)

The view now updates by selections from the filter.

![Tableau view filtered by Consumer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_9.png)

To filter as an array, select **Multiple selection** as the dashboard filter’s Selection Type. Click **Include all values** in the parameter.

![Include all values checked](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_10.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The first filter interaction is used if Include all values isn’t checked.

The view updates by multiple selections from the filter.

![Tableau sales overview filtered by Consumer and Corporate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_enable_tableau_views_filter_11.png)

#### See Also

- [CRM Analytics Dashboard JSON Overview](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html)