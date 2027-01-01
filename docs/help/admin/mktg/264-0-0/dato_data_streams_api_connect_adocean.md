---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fed5945c0e90595c2749aeb0b8e9d1d456983f9fbd8db4b12fc419393170c54
title: Adocean Gemius API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_adocean.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_adocean.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa468d7c6e2c61b8fbaa55b0a7c2b3c12a505b442c60cb67e793f97da641dd10
description: Adocean is an Ad Server platform that offers advertising space to several Ad Providers at the same time, allowing the same space to be used for direct sales. This enables the automatic optimization of revenue from a single advertising space.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adocean Gemius API Connector

Adocean is an Ad Server platform that offers advertising space to several Ad Providers at the same time, allowing the same space to be used for direct sales. This enables the automatic optimization of revenue from a single advertising space.

- Channel: Display
- Data Stream Types:
    - Ads
    - Conversion Tags
- Data Lag: 1 Day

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e93">
              <p style="margin-bottom:0;">AdOcean Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e99">INTELLIGENCE Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e102">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">date_id</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Day</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">campaign_external_id (CampaignId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Campaign Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">campaign_name (CampaignName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Campaign Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">campaign_start_time (startTS)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Campaign Start Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">campaign_end_time (endTS)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Campaign End Date </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">media_buy_external_id (PlacementId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Media Buy Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">media_buy_name (PlacementName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Media Buy Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">exchange_external_id (PublisherId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Exchange Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">exchange_name (PublisherName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Exchange Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">currency</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Currency</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Attribute</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">ad_key (CreativeId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Creative Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">ad_name (CreativeName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Creative Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">ad_category (creativeTypeName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Creative Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">ad_format (creativeFormName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Creative Format</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">impressions (impressions)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Impressions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">clicks (clicks)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Clicks</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">media_cost (totalCost)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Media Cost</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">frequency (frequency)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Frequency</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e93 ">reach (reach)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e99 ">Reach</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e102 ">Measurement</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e363">
              <p style="margin-bottom:0;">AdOcean Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e369">
              <p style="margin-bottom:0;">INTELLIGENCE Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e375">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">date_id</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Day</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">campaign_external_id (CampaignId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Campaign Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">campaign_name (CampaignName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Campaign Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">media_buy_external_id (PlacementId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Media Buy Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">media_buy_name (PlacementName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Media Buy Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">exchange_external_id (PublisherId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Exchange Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">exchange_name (PublisherName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Exchange Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">currency</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Currency</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Attribute</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">conversion_tag_external_id (campaignActionID)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Conversion Tag Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">conversion_tag_name (campaignActionName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Conversion Tag Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">total_conversions (actions)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Total Conversions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">post_impressions (postViewActions)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Post Impression Conversions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">post_clicks (postClickActions)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Post Click Conversions</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Measurement</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">ad_key (CreativeId)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Creative Key</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">ad_name (CreativeName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Creative Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">ad_category (creativeTypeName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Creative Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

          </tr>
          <tr class="">
            <td data-label="AdOcean Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e363 ">ad_format (creativeFormName)</td>

            <td data-label="INTELLIGENCE Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e369 ">Creative Format</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e375 ">Dimension</td>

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

For this data to appear correctly in Marketing Cloud Intelligence, Marketing Cloud Intelligence performs a process similar to a Pivot Transformer, whereas the Dimension and Measurement are parsed as four separate Measurements - Video Views 25%, Video Views 50%....etc. As illustrated below:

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e741">
              <p style="margin-bottom:0;">Creative</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e747">
              <p style="margin-bottom:0;">Campaign</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e753">
              <p style="margin-bottom:0;">25% Viewed</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e759">
              <p style="margin-bottom:0;">50% Viewed</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39922e765">
              <p style="margin-bottom:0;">Fully Viewed</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Creative" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e741 ">Y</td>

            <td data-label="Campaign" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e747 ">X</td>

            <td data-label="25% Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e753 ">5</td>

            <td data-label="50% Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e759 ">2</td>

            <td data-label="Fully Viewed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39922e765 ">1</td>

          </tr>
        </tbody>
      </table>

## Known Issues

Checking the ‘Get Creative Interactions’ box in the Extended Properties retrieves an additional report from AdOcean. This means that every time the Data Stream is processed, it will be processing an additional report - potentially adding to the processing time. Additionally, due to the structure of the Creative Interactions data, as detailed above, Marketing Cloud Intelligence may not automatically parse some Creative Interaction Types.

## QA Your Data

- Within Marketing Cloud Intelligence, create a Pivot Table for the same Date Range and Client as the Report you generated in AdOcean.
- Since the AdOcean UI is limited to showing only three Dimensions at a time, your view in Marketing Cloud Intelligence should only include three Dimensions to match what you see in AdOcean.
- Match the Date Range of your view in Marketing Cloud Intelligence to the Date Range you’re looking at within the AdOcean UI.
- Compare the Measurement Totals per row to ensure the data is correct.