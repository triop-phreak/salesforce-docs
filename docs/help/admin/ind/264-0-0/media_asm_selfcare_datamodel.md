---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b05af63167198874d30cffbd2d3121d9cc92d7ec52c32524a813cd66c05dab94
title: Advertising Sales Management Self-Care Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_datamodel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_datamodel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25c6a61fcc086feaef4b82e975cfa66a47f843c04ac0d7037a7e4b77819630a9
description: Advertising Sales Management Self-Care uses some extensions to the ​Salesforce Industries Communications, Media, and Energy data model, along with some new objects, which have been introduced to the existing data model.
products:
  - Media
release: "264"
---
# Advertising Sales Management Self-Care Data Model

Advertising Sales Management Self-Care uses some extensions to the ​Salesforce Industries Communications, Media, and Energy data model, along with some new objects, which have been introduced to the existing data model.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Here's a list of key objects with selected fields that have been extended and are used in Advertising Sales Management Self-Care.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e65">
              <p style="margin-bottom:0;">Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e71">
              <p style="margin-bottom:0;">Record Types</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e77">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21375e65 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Advertiser Account</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Advertiser Account is an account for an entity who buys
                advertising deals directly from a publisher.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Agency Account</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Agency Account is an account for an entity who buys
                advertising deals on behalf of an advertiser.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Brand Account</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Brand Account is an account for an entity, which is used to
                identify the agency in the market.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e65 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Media Campaign</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Media Campaign is a collection of advertisements sharing a
                message or theme, with different media placements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Budget Amount</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Budget Amount is a field to capture the budget amount of the
                advertiser, agency, or brand for the particular media
                campaign.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e65 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Media Plan</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Media Plan is a plan outlining selected media outlets, such as
                print, digital, and so on, in which to place paid
                advertisements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Media Plan Budget</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Media Plan Budget is a field to capture the budget amount of
                the advertiser, agency, or brand for the particular media
                plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e65 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e71 ">
              <p style="margin-bottom:0;">Insertion Order</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e77 ">
              <p style="margin-bottom:0;">Insertion Order is a document depicting the agreement between
                the publisher and advertiser to run a campaign.</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's a list of key objects with selected fields that have been introduced and are used in Advertising Sales Management Self-Care.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e252">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e258">
              <p style="margin-bottom:0;">Record Types</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21375e264">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Server (AdServer)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server Application Name
                (AdServerApplicationName)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">AdServer stores and delivers advertising content
                onto various platforms. It is used to identify with which ad server
                the placement is associated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server Network Id (AdServerNetworkIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Allowed Ad Priority Types (AllowedAdPriorityTypes)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Named Credential Reference
                (NamedCredentialReference)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Server Account (AdServerAccount)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server (AdServerId)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Account Ad Server captures the mapping of an
                Account with an Ad Server. When you create an Advertiser account,
                you must map the account to one or more Ad Servers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Advertiser (AdvertiserId</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server Advertiser Identifier
                (AdServerAdvertiserIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Server User (AdServerUser)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server (AdServer)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">User Ad Server captures the mapping of a user with
                an Ad Server. The user (for example, a media planner or AdOps) needs
                to have an account in the Ad Server.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User (User)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server User Identifier (AdServerUserIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Media Channel (MediaChannel)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Available Languages (AvailableLanguages)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Media Property defines a web page, a TV program,
                or a publication. A Media Property may contain one or more Ad
                Spaces, into which Ad Servers can place or serve up Ad
                Creatives.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Created By (CreatedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Last Modified By (LastModifiedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Type (MediaType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Name (Name)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Owner Name (OwnerId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Pricing Category (PricingCategory)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Publication Frequency (PublicationFrequency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Publisher (PublisherId) </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Publisher Primary Contact
                (PublisherPrimaryContactId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Space Specification
                (AdSpaceSpecification)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Active (IsActive)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Ad Space Specification defines a specific place or
                a group of places where an Ad Creative may be served. In other
                words, whether it is a single Ad Space or an Ad Space
                Group.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server (AdServerId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Type (AdSpaceType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">AdServer AdSpace Identifier
                (AdServerAdSpaceIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Property (MediaPropertyId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Record Type (RecordTypeId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Space Group Member
                (AdSpaceGroupMember)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Group (AdSpaceGroupId)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">AdSpace Group Member defines the association of an
                Ad Space Specification record with an Ad Space Group record. It
                provides information about which Ad Spaces are part of a given Ad
                Space Group.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Group Member (AdSpaceGroupMemberId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Creative Size Type
                (AdCreativeSizeType)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Height (Height)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Ad Creative SizeType defines the size of the Ad
                Creative. For example, 400x450.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Type (MediaType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Run Time (RunTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Unit of Measure (UnitOfMeasure)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Width (Width)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Space Creative Size Type
                (AdSpaceCreativeSizeType)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad SpaceCreative SizeType (AdCreativeSizeType)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Ad Space Creative SizeType captures the possible
                SizeTypes that can be assigned to an Ad Space.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Specification (AdSpaceSpecification)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="41" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Quote Line (AdQuoteLine)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed (IsAdBleedEnabled)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="41" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Media Plan Placement is an extension to the Quote
                Line Item. The Media Plan Placement is a combination of a Quote Line
                Item and Ad Space Specification.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed Amount (AdBleedAmount)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed Amount Unit of Measure (AdBleedAmountUom)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Creative SizeTypes (AdCreativeSizeTypes)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Creative URL (AdCreativeURL)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">AdPlacement Priority Type
                (AdPlacementPriorityType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Quote (AdQuoteId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Requested End Date (AdRequestedEndDate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Requested Start Date (AdRequestedStartDate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server (AdSpaceSpecificationAdServer)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Specification (AdSpaceSpecificationId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Type (AdSpaceSpecificationType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Time Per Episode (AdTimePerEpisode)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Bonus Ad Time (BonusAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Cost Per Rating Point (CostPerRatingPoint)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Created By (CreatedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Customer Day Part 1 (CustomerDayPart)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Gross Rating Point (GrossRatingPoint)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Implied Rate (ImpliedRate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Implied Total (ImpliedTotal)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Last Modified By (LastModifiedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum Frequency (MaximumFrequency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum Frequency Interval
                (MaximumFrequencyInterval)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum User Frequency (MaximumUserFrequency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum User Frequency Interval
                (MaximumUserFrequencyInterval)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Channel (AdSpaceSpecificationMediaChannel)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Type (MediaType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">One Time Charge (QuoteLineItemOneTimeCharge__c)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">One Time Total (QuoteLineItemOneTimeTotal__c)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Paid Ad Time (PaidAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Percentage Ad Time (PercentageAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Placement Name (Name)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Product Code (QuoteLineItemProductCode)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Quantity (QuoteLineItemQuantity)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Quote Line Item (QuoteLineItemId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Sponsorship Type (SponsorshipType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Targeting Parameters (TargetingParameters)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Total Ad Time (TotalAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User Engagement Goal Type (UserEngagementGoalType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User Engagement Goal Unit (UserEngagementGoalUnit)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User Engagement Goal Unit Type
                (UserEngagementGoalUnitType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="35" style="vertical-align:top;" headers="d21375e252 ">
              <p style="margin-bottom:0;">Ad Order Item (AdOrderItem)</p>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed (IsAdBleedEnabled)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="35" style="vertical-align:top;" headers="d21375e264 ">
              <p style="margin-bottom:0;">Order Ad Placement is an extension to the Order
                Line Item. The Order Ad Placement is a combination of an Order Line
                Item and Ad Space Specification.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed Amount (AdBleedAmount)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Bleed Amount Unit of Measure (AdBleedAmountUom)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Creative Size Types (AdCreativeSizeTypes)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Creative URL (AdCreativeUrl)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Placement Priority Type
                (AdPlacementPriorityType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Requested End Date (AdRequestedEndDate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Requested Start Date (AdRequestedStartDate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server Order Identifier
                (AdServerOrderIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Server Order Line Identifier
                (AdServerOrderLineIdentifier)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Space Specification (dSpaceSpecificationId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Ad Time Per Episode (AdTimePerEpisode)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Bonus Ad Time (BonusAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Cost Per Rating Point (CostPerRatingPoint)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Created By (CreatedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Customer Day Part 1 (CustomerDayPart1)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Gross Rating Point (GrossRatingPoint)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Implied Rate (ImpliedRate)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Implied Total (ImpliedTotal)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Last Modified By (LastModifiedById)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum Frequency (MaximumFrequency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum Frequency Interval
                (MaximumFrequencyInterval)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum User Frequency (MaximumUserFrequency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Maximum User Frequency Interval
                (MaximumUserFrequencyInterval)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Media Type (MediaType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Order (OrderId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Order Product (OrderItemId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Paid Ad Time (PaidAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Placement Name (Name)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Quote Line Item (QuoteLineItemId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Sponsorship Type (SponsorshipType)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Targeting Parameters (TargetingParameters)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">Total Ad Time (TotalAdTime)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User Engagement Goal Unit (UserEngagementGoalUnit)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d21375e258 ">
              <p style="margin-bottom:0;">User Engagement Goal Unit Type
                (UserEngagementGoalUnitType)</p>
            </td>

          </tr>
        </tbody>
      </table>