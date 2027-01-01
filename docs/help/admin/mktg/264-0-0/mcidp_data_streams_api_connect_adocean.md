---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7032e9798c5634b00e1233d5d40b22a5f8372f90901a8ed8aec406037e35170b
title: Adocean Gemius API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_adocean.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_adocean.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e779706fee329f4a2e1fd166ab0837902736b33655c29b615427088a8c189397
description: Adocean is an Ad Server platform that offers advertising space to several Ad Providers at the same time, allowing the same space to be used for direct sales. This enables the automatic optimization of revenue from a single advertising space.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adocean Gemius API Connector

Adocean is an Ad Server platform that offers advertising space to several Ad Providers at the same time, allowing the same space to be used for direct sales. This enables the automatic optimization of revenue from a single advertising space.

- **Channel**: Display
- **Data Stream Types**:
    - Ads
    - Conversion Tags
- **Data Lag**: 1 Day

## Prerequisites

A valid Gemius username and password is required.

## Setup Process

- Enter your Gemius credentials, and after it is authenticated, a list of all the Clients that you have access to is populated.
- Select the Client you wish to pull data for from the ‘Users’ dropdown.

## Details

The following Dimensions and Measurements are pulled by default and mapped to the Ads Data Stream Type:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e101">
                <p style="margin-bottom:0;">AdOcean Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e107">INTELLIGENCE Field</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e110">
                <p style="margin-bottom:0;">Type</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">date_id</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Day</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">campaign_external_id (CampaignId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Campaign Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">campaign_name (CampaignName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Campaign Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">campaign_start_time (startTS)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Campaign Start Date</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">campaign_end_time (endTS)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Campaign End Date </td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">media_buy_external_id (PlacementId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Media Buy Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">media_buy_name (PlacementName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Media Buy Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">exchange_external_id (PublisherId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Exchange Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">exchange_name (PublisherName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Exchange Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">currency</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Currency</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Attribute</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">ad_key (CreativeId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Creative Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">ad_name (CreativeName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Creative Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">ad_category (creativeTypeName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Creative Category</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">ad_format (creativeFormName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Creative Format</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">impressions (impressions)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Impressions</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">clicks (clicks)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Clicks</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">media_cost (totalCost)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Media Cost</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">frequency (frequency)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Frequency</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e101 ">reach (reach)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e107 ">Reach</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e110 ">Measurement</td>

            </tr>
          </tbody>
        </table>

The following Dimensions and Measurements are pulled by default and mapped to the Conversion Tag Data Stream Type:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e374">
                <p style="margin-bottom:0;">AdOcean Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e380">
                <p style="margin-bottom:0;">INTELLIGENCE Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e386">Type</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">date_id</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Day</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">campaign_external_id (CampaignId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Campaign Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">campaign_name (CampaignName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Campaign Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">media_buy_external_id (PlacementId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Media Buy Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">media_buy_name (PlacementName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Media Buy Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">exchange_external_id (PublisherId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Exchange Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">exchange_name (PublisherName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Exchange Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">currency</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Currency</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Attribute</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">conversion_tag_external_id (campaignActionID)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Conversion Tag Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">conversion_tag_name (campaignActionName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Conversion Tag Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">total_conversions (actions)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Total Conversions</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">post_impressions (postViewActions)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Post Impression Conversions</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">post_clicks (postClickActions)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Post Click Conversions</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Measurement</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">ad_key (CreativeId)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Creative Key</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">ad_name (CreativeName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Creative Name</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">ad_category (creativeTypeName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Creative Category</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
            <tr class="">
              <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e374 ">ad_format (creativeFormName)</td>

              <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e380 ">Creative Format</td>

              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e386 ">Dimension</td>

            </tr>
          </tbody>
        </table>

There are additional unmapped fields that you can map manually for both Data Stream Types.

## Extended Properties

- Date Breakdown
    - Day - This is the default Date Breakdown and aggregates the data by a daily Date Breakdown.
    - Week - Selecting this aggregates the date by a weekly Date Breakdown.
    - Aggregated - Selecting this setting means that the data won’t be aggregated on a Daily or Weekly level. Instead, the data is assigned a Data Date based on the day of its retrieval. This setting is most useful for viewing Unique Measurements, such as Reach and Frequency without having a Daily or Weekly aggregation applied to them.
- Placement Display Mode - From here you can determine whether to retrieve Placements, Folders or both:
    - Leaves - Selecting this retrieves Placements
    - Nodes - Selecting this retrieves Folders
    - All - Selecting this retrieves both Placements and Folders. Selecting this option could lead to duplications of the Measurements data.
- Get Conversions - This is checked by default and pulls Conversions data to the Conversion Tag Data Stream Type.
- Get Creative Interactions - Selecting this pulls Video Interaction Measurements (such as Video Completions) into the Ads Data Stream Type.
- Get Full Placement Path - Retrieve the full directory path of the Placement in a Dimension called placementFullPath unmapped in Ads and Conversion Tag buckets.

In AdOcean’s UI, Creative Interactions are represented as different values under a Dimension called ‘Creative Interaction’, where the quantity of each type of Creative Interaction is placed under a Measurement called ‘Interactions’, as shown below:

   
| Creative | Campaign | Creative Interaction | Interactions (#) |
| --- | --- | --- | --- |
| Y | X | 25% Viewed | 5 |
| Y | X | 50% Viewed | 2 |
| Y | X | Fully Viewed | 1 |

For this data to appear correctly in Marketing Cloud Intelligence Data Pipelines, Marketing Cloud Intelligence Data Pipelines performs a process similar to a Pivot Transformer, whereas the Dimension and Measurement are parsed as four separate Measurements - Video Views 25%, Video Views 50%....etc. As illustrated below:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
            <col style="width:20%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e758">
                <p style="margin-bottom:0;">Creative</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e764">
                <p style="margin-bottom:0;">Campaign</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e770">
                <p style="margin-bottom:0;">25% Viewed</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e776">
                <p style="margin-bottom:0;">50% Viewed</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29541e782">
                <p style="margin-bottom:0;">Fully Viewed</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Creative" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e758 ">Y</td>

              <td data-label="Campaign" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e764 ">X</td>

              <td data-label="25% Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e770 ">5</td>

              <td data-label="50% Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e776 ">2</td>

              <td data-label="Fully Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29541e782 ">1</td>

            </tr>
          </tbody>
        </table>

## Known Issues

Checking the ‘Get Creative Interactions’ box in the Extended Properties retrieves an additional report from AdOcean. This means that every time the Data Stream is processed, it will be processing an additional report - potentially adding to the processing time. Additionally, due to the structure of the Creative Interactions data, as detailed above, Marketing Cloud Intelligence Data Pipelines may not automatically parse some Creative Interaction Types.

## QA Your Data

- Within Marketing Cloud Intelligence Data Pipelines, create a Pivot Table for the same Date Range and Client as the Report you generated in AdOcean.
- Since the AdOcean UI is limited to showing only three Dimensions at a time, your view in Marketing Cloud Intelligence Data Pipelines should only include three Dimensions to match what you see in AdOcean.
- Match the Date Range of your view in Marketing Cloud Intelligence Data Pipelines to the Date Range you’re looking at within the AdOcean UI.
- Compare the Measurement Totals per row to ensure the data is correct.