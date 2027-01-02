---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 740b3345a58bbd6a1eee9a66820eeff3e660b7646f688f6bf0c5d392c387a571
title: Visual Segment Creation to Data 360
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/segments.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/segments.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e4e1fdcc1a53e8c540777e2bbb699a832c02ae42ade6bca85d54e1430ef3e02
description: Create visual segments in Tableau and send them to Salesforce Data 360.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Visual Segment Creation to Data 360

Segmentation enables data analysts to curate relevant portions of data from their analyses in Tableau and seamlessly transfer them to [Salesforce Data 360](https://www.salesforce.com/products/data/). Once in Data 360, marketing professionals can use various platforms (such as [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/)) to quickly take high-impact steps to boost marketing campaigns with ease.

## About segmentation

### Overview and examples

Segmentation that starts in Tableau provides a way for analysts to visually explore their audience (typically customers) and send data about relevant portions of the target population to Data 360. From Data 360, marketers can publish to other Salesforce clouds or platforms for further analysis and action.

To better understand the benefits of segmentation and how it works, let’s consider a likely use case. A data analyst reviewing an analysis of data about a recent marketing campaign in Tableau identifies a segment with lower engagement than the overall campaign audience. The data analyst knows this is an important subset of the overall data that the marketing team will want to address. So, the data analyst sends this low-engagement segment to Data 360.

From Data 360, a member of the marketing team (or marketer) can access the segment to get a filtered view of the campaign data related to the low-engagement group. With a focused snippet of the overall data, it’s easier for the marketer to determine the actions they need to take to improve engagement.

With an action plan in mind, the marketer publishes the segment on Salesforce Marketing Cloud or a similar platform where they created the original campaign.

In this example and similar scenarios, the data analyst benefits from the robust analysis capabilities in Tableau while efficiently handing off their findings to the marketer. The marketer benefits from accessing a targeted view of data that’s relevant to them that they can manage and send to the marketing tools they’re already using. Most importantly, the customers benefit from marketing campaigns that effectively reach them.

### Workflow

With segmentation, you can streamline the collaboration between data analysts working in Tableau and marketers working in Data 360 and connected marketing platforms. The typical workflow looks like:

1. The data analyst uses a viz in Tableau to analyze and identify a subset of the customer data that’s relevant, meaningful, and actionable to marketers.
2. The data analyst creates a segment of their audience data from their Tableau viz and sends it to Data 360.
3. The marketer accesses the segment from Data 360. From there, they create a plan for acting on the segment data, and send it to their activation target. The activation target is typically a marketing platform or tool that the marketing team uses to manage marketing campaigns, such as [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/).
4. The marketer launches the marketing campaign from the activation target, and analyzes the campaign results from their platform of choice.

### Learn more

To learn more about segmentation, check out these helpful resources:

- [Segmentation](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_segments.htm&type=5) (Salesforce Help) - Get a comprehensive review of segmentation and activation on Data 360.
- [Segmentation and Activation module](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-segmentation?trailmix_creator_id=mcguide2&trailmix_slug=customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) - Learn how to create, filter, and activate marketing segments with Data 360.
- [Segmentation Filter Examples](https://help.salesforce.com/s/articleView?id=sf.c360_a_examples_of_segmentation_filters.htm&type=5) (Salesforce Help) - For common use cases for segmentation and get inspiration for creating your own segments.
- [Data 360 and the Ethical Use of Data trailmix](https://trailhead.salesforce.com/users/mcguide2/trailmixes/customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) - Learn how you can use ethical practices when building marketing segments in Data 360.

## Requirements for segmentation

### License requirements

To create a segment in Tableau, data analysts need a Creator license for Tableau Cloud.

To publish a segment in Data 360, marketers need:

- Developer, Enterprise, Performance, or Unlimited Salesforce edition
- Segmentation and Activation add-on license for Data 360 (**Note:** As of September 2025, this add-on license is not needed. For more information, see [Data 360 License, Credits, and Permission Set Changes in September through November 2025](https://help.salesforce.com/s/articleView?id=005131350&type=1 "Link to Salesforce Data 360 Help")).
- Standard Data 360 permission set and the appropriate marketing-specific permissions (see [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=sf.c360_a_userpermissions.htm&type=5) for more information)
- (Recommended) [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/), for activating segments
- (Optional) The Ad Audiences add-on license for Data 360, for activating segments to advertising platforms

### Data requirements

#### Data sources and connections

To create a segment, your [data source](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) must use a single [direct connection to live data](https://www.tableau.com/blog/tableau-cloud-tips-extracts-live-connections-cloud-data) (no extracts) and your viz must use a single data source. Published data sources, multiple connections, and multiple data sources aren’t supported.

#### Data model configuration

When configuring your data model in Data 360, be sure to:

- Connect to a Profile DMO, and have the Profile DMO set as the left-most table in the Data Source tab
- Use only one [primary key](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm&type=5)

When configuring your data model in Tableau, be sure to:

- Use a table that’s used only one time in the data source
- Only use a single table in the logical layer (multiple logical tables aren’t supported)
- Avoid including unions or custom SQL tables
- Only use joins between DMOs that match existing Data 360 relationships
- Use linear joins between DMOs in which each object is only joined to a single object (rather than joining multiple objects to the same object)  
      
    For example, instead of:  
    ![Example of an incompatible join that connects multiple tables to the same object](/tableau/current/en-us/pro/desktop/en-us/Img/segments_joins1.png)  
      
    Do this:  
    ![Example of a compatible join comprised of three tables joined only to a single object each](/tableau/current/en-us/pro/desktop/en-us/Img/segments_joins2.png)
- Use join expressions that only include fields (calculations and multiple joins from a single table aren’t supported) and the equals operator (other operators aren’t supported)

When connecting your data model in Tableau to your data model in Data 360, you can recreate any necessary portions of the model using [Tableau joins](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm).

#### Authentication

To create segments in Tableau, you must allow Tableau to connect to Data 360 using the Salesforce Data 360 connector. If the Data 360 connector isn't already configured on your Tableau site, [follow these steps](https://help.tableau.com/current/server/en-us/config_oauth_sfdc_cdp.htm).

In the connected app, add the following scopes:

- Perform ANSI SQL queries on Customer Data Platform data (cdp\_query\_api)
- Manage Customer Data Platform profile data (cdp\_profile\_api)
- Manage Customer Data Platform Ingestion API data (cdp\_ingest\_api)
- Perform segmentation on Data 360 data (cdp\_segment\_api)

#### User permissions requirements

To create a segment, work with your Salesforce admin to confirm that you have access to the following application programming interfaces (APIs):

- Write access for the [Create Segment API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_segments.htm)
- Read access for the [Data 360 Metadata API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_metadata_api.htm)

#### Field requirements

When you create a segment, use fields in your filters that are either existing database fields (rather than fields created by Tableau), or [groups](https://help.tableau.com/current/pro/desktop/en-us/sortgroup_groups_creating.htm). Fields that are cast to other data types might cause errors.

The following types of fields aren’t supported in segment filters:

- Measures with MEDIAN, PERCENTILE, or ATTR aggregations
- Table calculations
- Calculations
- Bins
- Groups based on sets, calculations, or combined fields
- Tableau-generated fields, such as:
    
    - Metadata fields (measure names/values)
    - Generated map-related fields (latitude and longitude)
    - Table type fields (count of object or logical table)
- Calculated insights
- Clusters

#### Filter requirements

When you create a segment, multiple filters are applied based on your configuration. Segment filters can include a combination of data source filters, context filters, view filters, and filters based on your viz selection.

Use quantitative filters for:

- A measure (with or without aggregation)
- A range of dates

Use categorical filters for segments with individual values selected.

The following types of filters aren’t supported in segments:

- Categorical filters with a top, wildcard, or condition filter
- Relative to current date filters with anything other than date and year for next/last N
- Relative to current date filters with anything other than date, month, and year for the current period
- Date filters with Month/Day/Year
- Date filters with date truncation
- Date filters with a datetime exact comparison to another datetime

Relative date filters with a specified anchor date are supported.

## Create a segment using engagement data

To create a segment from Tableau to Data 360 using engagement data, you must configure the correct modeling in Tableau using join clauses.

Use joins within a single logical table and join on the same field as defined in the relationships in the Data Model tab in Data 360.

For example, to create a segment using Email Engagement data for the Unified Individual in Tableau, configure your data model and map the relationships as shown.

![Data model mapping with Email Engagement data and Unified Individual](/tableau/current/en-us/pro/desktop/en-us/Img/UnifiedInd1.png)  
![Data model mapping with Email Engagement data and Unified Individual](/tableau/current/en-us/pro/desktop/en-us/Img/UnifiedInd2.png)  
![Data model mapping with Email Engagement data and Unified Individual](/tableau/current/en-us/pro/desktop/en-us/Img/UnifiedInd3.png) ![Data model mapping with Email Engagement data and Unified Individual](/tableau/current/en-us/pro/desktop/en-us/Img/UnifiedInd4.png)

**Note:** This example is for illustrative purposes only. Data in your Data 360 instance might use different relationships.

## Create a segment in Tableau

1. In Tableau, select the desired portion of the data in your viz, and then right-click and select Publish Segment to Salesforce.
    
    ![A viz with a portion of data selected and the Publish Segment to Salesforce menu option selected](/tableau/current/en-us/pro/desktop/en-us/Img/TableauSegmentMenu.png)
2. Configure your segment in the Create Segment for Data 360 dialog.
    
    Segment name is required. The name must start with a letter and can only contain alphanumeric characters and underscores. The name can’t contain consecutive underscores or end with an underscore, and spaces aren’t allowed. In Data 360, the segment name displays as the name that you specify in the Segment name field plus a timestamp of when you create the segment.
    
    When you add filters in the dialog, the filter field names appear under Rules.
    
    You can hover over a rule to learn more about it, such as the filter or mark selection that the rule was built on. Multiple rules might filter on the same field, but learning more about a rule’s origins can help you identify any duplicates.
    
    As you add each filter, a segment population count displays. The population count represents the count of individual data points (typically customers) who meet your filter criteria. You can use the population count to verify that your segment is working as expected by confirming that the count is the same in Tableau and Data 360. Tableau counts all individual records in your viz, but the segment only counts distinct individuals. To see distinct individuals in a Tableau viz that matches the segment count, use the Count Distinct (COUNTD) aggregated function.
    
    When you add rules, the Description is pre-populated with details about them. You can edit the description as needed, but there's a 255 character maximum. A description is optional, but it can make it easier to find the segment in Data 360.
3. Click Create. When the segment is created, a confirmation message appears with a link to view the segment in Data 360.
    
    ![Confirmation message showing segment was published with link to view it in Data Cloud](/tableau/current/en-us/pro/desktop/en-us/Img/SegmentToast.png)
    
    If you receive an error after clicking Create, confirm that you meet the [requirements to publish to Data 360](#Requirem) and [check the status of your organization’s Salesforce instance](https://help.salesforce.com/s/articleView?id=000384755&type=1).
4. In the confirmation message, click View in Data 360.
    
    For segments created in Tableau, you can modify the Segment Name, Description, and Publish Schedule in Data 360. To do so, click Edit Properties.
    
    You can’t revise a segment’s rules after you publish it. Instead, you must [delete the segment in Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_delete_segment.htm&type=5) and create a new one in Tableau.
5. From Data 360, your marketing team can [publish the segment to the appropriate activation targets](https://help.salesforce.com/s/articleView?id=sf.c360_a_publish_segment.htm&type=5).