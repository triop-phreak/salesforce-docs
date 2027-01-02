---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3238e42c936a5f037cbcd8b32868d62126b822f6783ac0a2c33bcb37b6e0ab4f
title: Data Warehouse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/data-analytics/data-warehouse.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/data-warehouse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9595073b456be7fc273418ec9fedd7997d94aea5beb9721c22bc68e0a41ee0c1
products:
  - Salesforce Personalization
---
# Data Warehouse

The Marketing Cloud Personalization Data Warehouse enables business analysts to connect BI tools to Personalization, and data scientists to analyze and enhance Personalization data as well as use the power of machine learning.

**note:** The Data Warehouse is available only to customers who have already purchased the Marketing Cloud Personalization - Data Warehouse add-on product.

## In This Article

This article discusses the following topics related to the Personalization Data Warehouse:

- What data is accessible?
- Physical Data Model Entity Relationship Diagram (ERD)
- Data Warehouse Dimensions
- Data Warehouse Activity (Fact) Tables

## What Data Is Accessible?

For every prospect, customer, and account who engages with your organization, Personalization maintains a unified profile that stores engagement details and a contextual understanding of the individual’s behavior. Profiles also include attribute data ingested from external sources or captured with each web visit. This attribute data includes things like referring sources, geolocation, and browser.

Personalization tracks detailed engagement statistics at the product level, as well as transactional data such as registrations, downloads, purchases, adds-to-cart. Using the Data Warehouse, business analysts can access this information to identify trends and patterns related to their product or content catalogs.

**important:** The Personalization Data Warehouse currently doesn’t support data related to User Owned Objects and Article, Blog, and Promotion catalog objects.

## Physical Data Model ERD

The following ERD shows the relationships between the **Dimension** and **Activity** (Fact) tables of the Personalization Data Warehouse. The [Data Dictionary](https://developer.salesforce.com/docs/marketing/personalization/guide/data-dictionary.md) article provides the complete data specifications on these tables in alphabetical order.

**important:** The `_dw_created_ts` field present in all Personalization Data Warehouse tables is a system field for tracking when a record was created. We advise against building dependencies on it as its name or the logic behind it can change without notice.

Instead, we recommend using the `created_ts` or `update_ts` fields, or other fields documented in the [Data Dictionary](https://developer.salesforce.com/docs/marketing/personalization/guide/data-dictionary.md) that are more suited to your use case.

### ERD Details

Due to the size of the full data warehouse model, we've provided **ERD Detail** sections at the end of each dimension and activity table sections for clarity. These sections present just the portion of the data warehouse ERD discussed. These sections show the following information for the tables in the ERD:

- Table name
- Field names
- Field data types (d=date, #=number, t=text/string, b=boolean, c=code)
- Primary Keys (indicated by key icon)
- Foreign Keys (indicated by "up-and-out" arrow)
- Fields used as Foreign Key by other tables (indicated by "down-and-in" arrow)

![ER Diagram](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd.png)

## Data Warehouse Dimensions

The dimension tables in the default Personalization Data Warehouse provide the context for data analysis in the following dimensions:

- User
- Product
- Campaign
- Location (deprecated)
- User Segment
- Customer Survey (deprecated)

### Tables by Dimension

The following sections present the data warehouse tables used to store data for each dimension.

#### User

The dimension tables that store data associated with the User dimension include the following:

- `user`
- `user_attribute`
- `user_alias`

#### Product

The dimension tables that store data associated with the Product dimension include the following:

- `product`
- `product_category`
- `category`
- `product_attribute`
- `product_dimension`
- `dimension`

#### Campaign

The dimension tables that store data associated with the Campaign dimension include the following:

- `campaign`
- `experience`

#### Location (deprecated)

The dimension tables that store data associated with the Location (affiliate) dimension include the following:

- `location` (deprecated)
- `country` (deprecated)

**important:** The `location` and `country` dimension tables are now deprecated and no longer in use.

#### User Segment

The `segment` dimension table stores data associated with the specific segment for which a user has qualified.

#### Customer Survey (deprecated)

The `survey_question` dimension table stores data associated with the customer survey questions that exist in the current system.

**important:** The `survey_question` dimension table is now deprecated and no longer in use.

### ERD Detail - Dimensions

The following sections present the tables in the **Dimension** side of the data warehouse ERD broken into top and bottom sections.

#### ERD Detail - Dimension Top

![Dimension Top](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-dimension-top.png)

#### ERD Detail - Dimension Bottom

![Dimension Bottom](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-dimension-bottom.png)

## Data Warehouse Activity (Fact) Tables

The following sections list the activity (fact) tables in the default Personalization data warehouse that collect and store the values used with dimension tables analysis. The tables are presented in the order in which they appear in the **Activity** side of the ERD shown in this article (left-to-right, top-to-bottom). The **ERD Detail** section at the end of each subsection presents corresponding table details for the listed tables.

### Activity Tables - ERD Top

The activity tables in the top portion of the ERD Activity side include:

- `user_visit_detail`
- `user_visit_detail_utm_parameters`
- `path` (affiliate)
- `user_search`
- `user_send`
- `user_send_activity`

#### ERD Detail - Activity Top

![Activity Top](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-activity-top.png)

### Activity Tables - ERD Middle-Left

The activity tables in the middle-left portion of the ERD Activity side include:

- `segment_membership`
- `user_campaign_state`
- `user_click`
- `user_order_attribute`
- `order_line_item_attribute`
- `user_order`
- `user_user_visit_lookup`
- `user_impression`

#### ERD Detail - Activity Middle-Left

![Activity Middle-Left](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-activity-middle-left.png)

### Activity Tables - ERD Middle-Right

The activity tables in the middle-right portion of the ERD Activity side include:

- `user_daily_stat_item_stat_promotion`
- `user_goal_completion`

#### ERD Detail - Activity Middle-Right

![Activity Middle-Right](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-activity-middle-right.png)

### Activity Tables - ERD Bottom-Left

The activity tables in the bottom-left portion of the ERD Activity side include:

- `order_line_item`
- `goal_completion_attribution`
- `user_visit`
- `user_daily_stat_item_stat_category`
- `user_daily_stat_item_stat_product`
- `goal_completion_line_item`
- `user_dismissal`
- `goal_completion_attribution_promoted_item`
- `survey_response` (depracated)

**important:** The `survey_response` dimension table is now deprecated and no longer in use.

#### ERD Detail - Activity Bottom-Left

![Activity Bottom-Left](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-activity-bottom-left.png)

### Activity Tables - ERD Bottom-Right

The activity tables in the bottom-right portion of the ERD Activity side include:

- `user_daily_stat_item_stat_product`
- `user_daily_stat`
- `user_daily_stat_action`
- `user_engagement_history`
- `user_daily_stat_item_stat_dimension`

#### ERD Detail - Activity Bottom-Right

![Activity Bottom-Left](https://developer.salesforce.com/media/data-analytics/data-warehouse-erd-activity-bottom-right.png)
