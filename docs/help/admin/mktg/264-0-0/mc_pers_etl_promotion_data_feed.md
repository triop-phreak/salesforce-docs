---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be49b0032bdde0ce45a424027c7ad55647a7ed089dd74e95dae65a9872ee2f8e
title: Promotion ETL Data Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_promotion_data_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_promotion_data_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e5c48fa3eb5970c858443c6dce2cf19169b4484fec669c744dc3df366280502
description: Use the Promotion ETL data feed to add promotions for your catalog for both rule-based and machine learning-driven cross-channel decisioning.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Promotion ETL Data Feed

Use the Promotion ETL data feed to add promotions for your catalog for both rule-based and machine learning-driven cross-channel decisioning.

## About Ingesting Promotion Data

To update or add an asset to an existing promotion, you must include all data about the promotion in the ETL file, even if the values aren't changing. When Personalization processes the ETL file, it replaces any existing data with the data in the file.

## Requirements

- ETL files must be in a CSV file format that adheres to the schema for the data feed. Files that don’t follow the file naming conventions or the appropriate schema result in errors and fail to process.
- Before uploading a promotion ETL data feed, confirm that promotions are enabled for your catalog. Also, be sure to add any applicable related catalog objects and attributes to the promotion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If the ETL file includes data associated with a related catalog object or attribute that isn’t configured, Personalization doesn’t apply that data for the promotion. Configure attributes and related catalog objects before uploading the ETL file.
- Sort the file by promotion ID. You can sort the file yourself before uploading it, or you can enable sorting on the Gear Configuration page by selecting the Promotion ETL Sort Before Grouping option. If the file isn't sorted, Personalization doesn’t upload it, so you must sort and resubmit the file to process it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you aren’t sure of the ID for an existing promotion, select **Promotions** from the **Catalog** section of the main navigation, hover over a column header, click the three dots, and select **Columns** | **ID**.
- To add multiple assets to a single promotion, include multiple lines with the same promotion ID. Each line item requires all promotion information, not just the asset details.
- Field names that begin with `attribute:` must match the custom attribute names in the Attributes section of the Catalog and Profile Objects > Promotions page.

## Example

If a promotion has three assets associated with it, you include the promotion information in three rows in the ETL file. The only information that differs for each row is the asset information.

- If you’re updating a promotion, such as eligibility criteria, description, or URL, you must include all values associated with that promotion, even if each value isn’t changing.
- When creating your promotion ETL file, remember that Personalization updates all columns (fields) that you include in the file, replacing existing data with the contents in the column’s rows. If a column row is blank, Personalization removes the existing data that maps to the blank row. If you don’t want to update or edit an existing value, don’t include the column for that value in your ETL file.
- If you’re updating a promotion that has multiple assets, you must include a line item with that updated information for each asset. A promotion's assets are fully replaced with each ETL data feed, so only the assets in the most recent file exist for the promotion.

## Filename Format

`promotion-YYYY-MM-DD_HH-MM-SS.csv`

## Schema

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note For a promotion to be eligible to use the Einstein Decisions web template, you must include an asset with a contentZone or tag that matches one of the web content zones defined in your site map.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.903691813804173%">
          <col style="width:32.102728731942214%">
          <col style="width:22.953451043338685%">
          <col style="width:13.32263242375602%">
          <col style="width:11.717495987158909%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e136">Field Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e139">Description </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e142">Example Values </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e145">Maximum Length </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e148">Data Type </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>id</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e139 ">Required. Represents the unique identifier for
              a promotion. If a promotion exists with the ID of a promotion in the ETL
              file, Personalization updates it with the information in the file.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">offer12345</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">255</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e136 ">
              <code>attribute:name</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">Required. Represents the name of the promotion, and must
              contain at least one alphanumeric character.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>Winter Savings</p>
              <p style="margin-bottom:0;">Huge Savings Event</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e136 ">
              <code>attribute:url</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">Required. An RFC-3986-compliant URL that represents the
              destination to send the user to upon click.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">https://example.com/default/footwear.html</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e136 ">
              <code>asset:imageUrl</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">Required. A fully qualified URL for an assets image. You
              can only have one asset image link per row in the ETL file. If you’re
              associating multiple assets with a single promotion, you must have multiple
              rows for that promotion. Include all information pertinent to that promotion
              in each row, with the data for the assets being the only difference between
              each row.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">https://example.com/img/shoes9876543.png</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>asset:contentZones</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e139 ">
              <p>Required. Content zones and tags are eligibility filters applied to a
                promotion’s asset. A single asset can have multiple content zones or
                tags, which are referenced in a campaign to help filter the assets that
                return in a campaign response. Multiple content zones and tags can be
                added using a pipe-separated list. </p>
              <p>You can’t have duplicate content zones or tags on multiple assets that
                are tied to a single promotion. For example, if one promotion has two
                associated assets, they can’t share a common content zone or tag. They
                must be unique across those two assets.</p>
              <p style="margin-bottom:0;">Content zones and tags can be duplicated across promotions. For example,
                if you have two promotions that each have one associated asset, they can
                both have the same content zone or tag.</p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">Homepage Hero|Winter Savings|Spring Sale|Back to School</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>attribute:published</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>An <a href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank">ISO 8601</a>
                date and time string for the promotion’s published date. All dates are
                stored in UTC time. Timezone offsets aren’t supported. The promotion is
                available only to show to a user between the published and expiration
                dates. </p>
              <p style="margin-bottom:0;">If you provide only a published date, a promotion becomes eligible to
                return in a campaign response on that date and remains eligible from that
                time forward. If you don’t provide any dates, a promotion always counts
                as an active promotion for campaign response consideration. </p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">2022-04-12T10:23:37Z</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>attribute:expiration</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>An <a href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank">ISO 8601</a>
                date and time string for the promotion’s expiration date. All dates are
                stored in UTC time. Timezone offsets aren’t supported. The promotion is
                available only to show to a user between the published and expiration
                dates. </p>
              <p style="margin-bottom:0;">If you provide only an expiration date, a promotion becomes inactive on
                that date and is no longer eligible to return in a campaign response. If
                you don’t provide any dates, a promotion always counts as an active
                promotion for campaign response consideration. </p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">2022-04-12T10:23:37Z</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>attribute:description</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">Represents the description of the promotion, and must
              contain at least one alphanumeric character.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p style="margin-bottom:0;">Great savings are here!</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">250</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>attribute:</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">The custom attributes for the promotion. Column headers
              begin with <code>attribute:</code> and are followed
              by the attribute name as it appears on the Promotions page. The header value
              must match the attribute name in the system, and the values must conform to
              the configured data type.</td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>attribute:loyaltyTier</p>
              <p style="margin-bottom:0;">attribute:offerType</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">Any (string, integer, Boolean, date)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>relatedCatalogObject:</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>You can define and import additional related catalog objects, such as
                brands, countries, destinations, and properties. Each related catalog
                object name must match a catalog object type configured on the Catalog
                and Profile Objects page. Column headers begin with
                <code>relatedCatalogObject:</code> and are followed by a catalog object name.
              </p>
              <p>When the related catalog object cardinality is "many per item,” a
                promotion can have multiple related catalog objects in separate columns,
                or multiple values for the same related catalog object separated by the
                pipe character in the same column. A literal pipe in one of the values is
                represented as two pipe characters in the file.</p>
              <p style="margin-bottom:0;">Note: This field replaces the <code>dimension:</code> field. </p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>relatedCatalogObject:brand</p>
              <p>Brand1 | Brand2 | Brand 3</p>
              <p>relatedCatalogObject:destination</p>
              <p>America</p>
              <p>relatedCatalogObject:properties</p>
              <p style="margin-bottom:0;">Hotel1|Hotel2|Hotel3</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">255</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>userMatchAttribute:[userAttributeName]</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>Promotion eligibility criteria based on exact matches to user attributes
                can be included in the file. The user attribute must exist in the system
                for Personalization to apply the eligibility criteria to the promotion. A
                promotion can have multiple user attribute match criteria, which you add
                with multiple columns. The column header begins with <code>UserMatchAttribute:</code> and is followed by
                the name of the user attribute.</p>
              <p>Format the input for a user attribute as: “true” or “false” followed by a
                space and a pipe-separated list, such as <code>.false
                           Salesforce|Tableau|Slack</code>. </p>
              <p style="margin-bottom:0;">If the input begins with “true,” a user must have an attribute that
                matches at least one of the values in the subsequent pipe-separated list
                to qualify to receive the promotion in a campaign response. If the input
                begins with “false,” a user can’t have any attributes that match the
                values in the pipe-separated list to qualify to receive the promotion in
                a campaign response.</p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>userMatchAttribute:loyaltyTier</p>
              <p>true 1|2|3</p>
              <p>userMatchAttribute:MobileAppDownload</p>
              <p>false Y</p>
              <p>userMatchAttribute:Company</p>
              <p style="margin-bottom:0;">false Salesforce|Tableau|Slack</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">Any (string, integer, Boolean, date)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>exclusionSegments</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>Represents promotion eligibility criteria based on segment exclusion
                logic. </p>
              <p>The segment IDs (not the segment names) in the file must exist in
                Personalization. To include multiple segment IDs, enter them as a
                pipe-separated list.</p>
              <p>See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_id_find.htm&amp;release=264.0.0&amp;type=5" title="You use a segment’s ID when defining its automation process in Automation Studio. There are also instances when you need a segment’s ID for an ETL data feed.">Find a Segment’s ID</a> for more
                information.</p>
              <p>If a user is a member of any of the segments listed in the segment
                exclusion criteria, they aren’t eligible to see the promotion.</p>
              <p style="margin-bottom:0;">If a user is a member of segments listed in both the inclusion and
                exclusion criteria, the exclusion logic takes priority, and the user
                isn’t eligible to receive the promotion.</p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>exclusionSegments</p>
              <p style="margin-bottom:0;">goXqo|ybkWF|MfYFa</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>inclusionSegments</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>Represents promotion eligibility criteria based on segment inclusion
                logic. </p>
              <p>The segment IDs (not the segment names) in the file must exist in
                Personalization. To include multiple segment IDs, enter them as a
                pipe-separated list.</p>
              <p>See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_id_find.htm&amp;release=264.0.0&amp;type=5" title="You use a segment’s ID when defining its automation process in Automation Studio. There are also instances when you need a segment’s ID for an ETL data feed.">Find a Segment’s ID</a> for more
                information.</p>
              <p>A user must be a member of all the segments listed in the inclusion
                criteria to be eligible to receive the promotion.</p>
              <p style="margin-bottom:0;">If a user is a member of segments listed in both the inclusion and
                exclusion criteria, the exclusion logic takes priority, and the user
                isn’t eligible to receive the promotion.</p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>inclusionSegments</p>
              <p style="margin-bottom:0;">YqO7X|U5t0V|HToYr</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">
              <p style="margin-bottom:0;">1023</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d27350e136 ">
              <code>attribute:archived</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e139 ">
              <p>Indicates that this promotion is archived. When true, the item is not
                visible in the catalog.</p>
              <p style="margin-bottom:0;">Defaults to false when no value is set. If this column is omitted from
                the feed file, then no changes will be made to the archived
                attribute.</p>
            </td>

            <td data-label="Example Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e142 ">
              <p>FALSE</p>
              <p>false</p>
              <p>TRUE</p>
              <p style="margin-bottom:0;">true</p>
            </td>

            <td data-label="Maximum Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e145 ">1023</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e148 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Sample File

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
          <col style="width:9.999999999999998%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">id </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">attribute:name </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">attribute:url </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">attribute:description </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">attribute:published </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">attribute:expiration </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">asset:contentZones </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">asset:imageUrl </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">relatedCatalogObject:brand </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">userMatchAttribute:loyaltyTier </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">offer1001</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">20% Off Shoes</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/default/footwear</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">20% offer on shoes</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-04-15</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-05-01</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">HomeHeroDesktop</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Library-Sites-NTO-SFRASharedLibrary/default/dw3984b9da/images/category/footwear-category-1680-400.jpg</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">offer1001</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">20% Off Shoes</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/default/footwear</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">20% offer on shoes</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-04-15</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-05-01</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">HomeHeroMobile</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Library-Sites-NTO-SFRASharedLibrary/default/dw9de36c8e/images/category/footwear-subcategory-men-200-200.png</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">offer1002</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">Nutrition Promotion</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/default/nutrition</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">Nutritional Promotion 2022</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-05-10</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-07-01</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">HomeHeroDesktop|HomeHeroMobile</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Library-Sites-NTO-SFRASharedLibrary/default/dwa91a0c16/images/category/nutrition-category-1680-400.jpg</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">Alpine</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">true Gold|Silver</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">offer1003</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">Electronics</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/default/electronics</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">Electronics Promotion 2022</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-06-01</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">2022-07-01</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">HomeHeroDesktop</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Library-Sites-NTO-SFRASharedLibrary/default/dw35e8ceb7/images/category/electronics-category-1680-400.jpg</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p style="margin-bottom:0;">false Bronze</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [ETL File Requirements](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_file_requirements.htm&release=264.0.0&type=5 "ETL files contain entries such as users, products, subscription list members, promotions, transactions, and more. These files must be in a CSV format and can be encrypted or compressed. The file formats must follow the explicit schema requirements for each ETL data feed. Typically, you upload ETL files automatically using the SFTP site, but you can also manually upload a file.")
- [Monitor ETL Feed Jobs on the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard.htm&release=264.0.0&type=5 "The Feeds Dashboard provides details about ETL feed jobs.")
- [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.")