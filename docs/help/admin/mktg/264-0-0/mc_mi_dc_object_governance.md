---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f952756f43ff3cb534acedf12a48d19206bb1a4288b595ea0a86e0e93a1e9cc
title: Enable Data Governance Permissions for Objects in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_dc_object_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_dc_object_governance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d5ad7aca002bcaa8aa52f486bad4e3235f6ba3e70722a3ab965c083dab43b7a
description: To use Data 360 Data Governance features for Marketing Intelligence, grant access to objects according to an access policy.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Enable Data Governance Permissions for Objects in Marketing Intelligence

To use Data 360 Data Governance features for Marketing Intelligence, grant access to objects according to an access policy.

Marketing Intelligence continues to evolve after setup. Each time a data source is connected or a pipeline is deployed, new Data 360 objects automatically generate in the background. As new objects are created and existing ones become relevant to new use cases, permissions must be continuously managed to ensure that users have the appropriate access.

You can manage access using either attribute-based access control (ABAC) or role-based access control (RBAC).

- Attribute-Based Access Control (ABAC): Allows or denies access based on attributes of the user, data, or environment.

- Role-Based Access Control (RBAC): Defined as part of a permission set and controls which data spaces, objects, and fields within those data spaces users can access.

These options provide granular control over user access to data. Follow the steps in [Grant Access to Data 360 Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US) to assign objects to an available policy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Associated Data 360 Objects ">
      <caption>Associated Data 360 Objects </caption>
      <colgroup>
        <col style="width:24.752475247524753%">
        <col style="width:25.247524752475247%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3436e79">Object Type</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3436e82">Category</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3436e85">Name </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d3436e88">Additional Information </th>
        </tr>
      </thead>
      <tbody>

        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Data Lake Object (DLO)</td>

          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Engagement</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Engagement</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Marketing Intelligence engagement data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Profile</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Profile</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Profile category data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Other</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Other</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Other category data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Engagement</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SecondaryEngagement</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Secondary engagement data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Profile</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SecondaryProfile</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Secondary profile data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Other</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SecondaryOther</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Secondary other category data</td>

        </tr>

        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="26" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Data Model Objects (DMOs) </td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Core Marketing Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Campaign</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Campaign information and metadata</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Ad</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Advertisement details</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MediaBuy</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Media buying information</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MediaBuyPackage</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Media buy package details</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MarketingChannel</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Marketing channel definitions</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MarketSegment</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Market segmentation data</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Ad-Related Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AdConversionTag </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Conversion tracking tags </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AdExchange</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Ad exchange information </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AdKeyword </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Keyword targeting data </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AdStrategy</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Ad strategy definitions </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AdSite </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Site placement information</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Engagement Summary Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ConversionEngagementSummary </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Conversion engagement metrics </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> DeliveryEngagementSummary</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Delivery engagement metrics </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">DeliveryVerificationEngmtSummary</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Delivery verification metrics</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebEventEngagementSummary</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Web event engagement data</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> WebPageEngagementSummary </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Web page engagement metrics </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Audience &amp; Targeting Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MarketingChannelEngagedAudience </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Engaged audience data </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MarketingChannelTargetedSegment</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Targeted segment information</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">DeviceTypeConfiguration </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Device targeting configuration </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Web &amp; Digital Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Website </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Website information </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Webpage</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Individual webpage data </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> WebsiteEvent</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Website event tracking</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebsiteSource </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Website traffic sources </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Social Media Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SocialMessage </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Social media message data </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SocialPage </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Social media page information </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Product Object</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Product</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Product information details </td>

        </tr>
        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="26" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Calculated Insights (CIOs)</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="9" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Performance Metrics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CPA</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost Per Acquisition</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CPC</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost Per Click </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> CPM</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost Per Mille </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CPV</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost Per View</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CPCV</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Cost Per Completed View</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> CTR</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Click Through Rate</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> ConversionRate</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Conversion rate calculation</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">InteractionRate</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Interaction rate metrics</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ViewRate </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> View rate calculations </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Social Media Metrics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CostPerEngagement</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost per social engagement</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CostPerFollow</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost per follower</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CostPerLike </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Cost per like/reaction acquisition</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">SocialEngagementRate</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Social engagement rate</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Video Metrics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">VideoCompletions25Rate </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">25% video completion rate </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">VideoCompletions50Rate </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">50% video completion rate </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> VideoCompletions75Rate</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> 75% video completion rate</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">VideoFullyPlayedRate</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">100% video completion rate</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">VideoViewRate </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Video view rate</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Financial Metrics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ROAS </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Return on Ad Spend</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ROI </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Return on Investment </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">CampaignBudget </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Budget calculations </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Website Analytics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">AverageTimeOnWebsite</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Average time spent on website</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> WebsiteVisitBounceRate </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Website bounce rate </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Aggregation Metrics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WeightedPositions </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Weighted position calculations </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UniqueCampaigns</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unique campaign counts </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UniqueMarketSegments </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unique market segment counts </td>

        </tr>
        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="7" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Data Pipeline Objects </td>

          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 "><a href="https://help.salesforce.com/s/articleView?id=mktg.mc_mi_api_list.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Data Sources </a></td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Campaign, MediaBuy, Ad, MarketingChannel, Delivery, Conversion, ConversionTag,
            Site</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Object types created for supported data sources</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Object Type Catergories</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">OTHER: Campaign, MediaBuy, Ad, MarketingChannel, ConversionTag, Site </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Object Types</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ENGAGEMENT: Delivery, Conversion</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Object Types</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Campaign Attribution Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">campaign-attribution</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Main attribution object </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> campaign-attribution-logical-view</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 "> Attribution logical view</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> campaign-attribution-semantic-relationship </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Attribution relationships </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Segment Intelligence Objects</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">market-segment </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Market segment intelligence data </td>

        </tr>
        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="11" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Marketing Performance Objects</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Performance Dimensions</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UnifiedChannelDateTime </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unified channel date/time dimension </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> UnifiedChannelMarketSegmentName </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unified channel market segment dimension </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UnifiedChannelType </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unified channel type dimension </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UnifiedChannelName</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unified channel name dimension </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">UnifiedChannelNameFromDataSource</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Unified channel name from data source </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Performance Measurements</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">TotalMarketingClicks </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing clicks measurement </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> TotalMarketingComments</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing comments measurement </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> TotalMarketingCTR</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing CTR measurement </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> TotalMarketingImpressions</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing impressions measurement </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> TotalMarketingShares</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing shares measurement </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">TotalMarketingVisits </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e88 ">Total marketing visits measurement </td>

        </tr>
        <tr class="">
          <td data-label="Object Type" class="slds-cell-wrap" rowspan="23" style="text-align:left;vertical-align:top;" headers="d3436e79 ">Schema Objects</td>

          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Advertisement</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Ad</td>

          <td data-label="Additional Information" class="slds-cell-wrap" rowspan="23" style="text-align:left;vertical-align:top;" headers="d3436e88 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Campaign</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Campaign</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Conversion</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Conversion</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Conversion Tracking </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">ConversionTag</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Delivery</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Delivery </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Verification </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">DeliveryVerification</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Device </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Device </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Audience</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">EngagedAudience</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Ad Exchange</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Exchange</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Keyword </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Keyword</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Channel</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MarketingChannel</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Media Buy </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MediaBuy</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Media Package</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">MediaBuyPackage</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Product</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Product </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Site </td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 "> Site</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Strategy</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Strategy</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Targeting</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">TargetedSegment</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Web Analytics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebAnalyticsEvent</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Web Analytics</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebAnalyticsPage</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Website</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">Website</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Website Event</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebsiteEvent</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Website Page</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebsitePage</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e82 ">Website Source</td>

          <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d3436e85 ">WebsiteSource</td>

        </tr>
      </tbody>
    </table>

If you have more than one data space, grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.