---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45aeba48fac52c55f5a38ff4994ec940d9eb800842c15a13c29cb623e773c477
title: Build Segments and Analytics with Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_data_cloud_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41abd1bb24fe5cc228e1dea25017112650d22801d616ea1ad8f2f03288967ac4
description: To drive calculated insights, build segments, and get the most out of other Data 360 features, use Account Engagement data with Data 360.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Build Segments and Analytics with Data 360

To drive calculated insights, build segments, and get the most out of other Data 360 features, use Account Engagement data with Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105574e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 ">To edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 ">Salesforce Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 ">To configure <span>Data 360</span> and edit data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 ">
              <p>One of these permission sets: </p>
              <ul>
                <li><span>Data 360</span> Admin</li>

                <li><span>Data 360</span> Marketing Admin</li>

                <li><span>Data 360</span> Data Aware Specialist</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 ">To build segments for <span>Data 360</span> One:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105574e78 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&amp;language=en_US" target="_blank"><span>Data 360</span> One User
                permission set</a></td>

          </tr>
        </tbody>
      </table>

Before you start, [connect Account Engagement to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&language=en_US) and [ingest Account Engagement data into Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Account Engagement user permissions allow access to [Enhanced Security Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_secure_data.htm&language=en_US). To create a dynamic list from Data 360, users require a permission set that grants access to the default Data Space and to view the Market Segment Definition.

## Create a Segment in Data 360

You can use Account Engagement prospect data to create a segment in Data 360.

Make sure that the Account Engagement Integration ID is mapped for each profile/person object you use.

1. In your default data space, [create a segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&language=en_US) based on a DMO that includes the Account Engagement Integration ID.
2. [Segment your data with attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&language=en_US).
3. [Publish your segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_segment.htm&language=en_US).

## Create a Dynamic List from a Data 360 Segment

After you create a Data 360 segment, create a dynamic list in Account Engagement to pull in your segment. You can create up to 100 dynamic lists per business unit and up to 1 million prospects per list. Each segment can be connected to one dynamic list.

Data 360 segments and Account Engagement dynamic lists update automatically based on criteria. Monitor your segments and dynamic lists over time, and adjust your criteria as needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note For Data 360 One, only segments created in the default Data 360 data space are supported. Users can only view segments shared with their companion org. For a segment to successfully create a dynamic list, a prospect has to be within the Companion org's business unit.

1. Create a dynamic list using a name that’s similar to the Data 360 segment that you’re connecting the dynamic list to, and select **Dynamic List**.
2. For Dynamic List Type, select **Data Cloud segment**.
3. Select a published segment from the default data space.
4. Save your work.

A new dynamic list can take up to 3 hours to populate for the first time. Allow up to 1 hour for a dynamic list to update after a Data 360 segment is refreshed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Record counts can vary between Account Engagement dynamic lists and Data 360 segments. For example, prospects in the Recycle Bin or those without a matching Data 360 Account Engagement Integration ID and Salesforce ID aren't counted. Segments in Data 360 can be built on Individuals, Unified Individuals, Leads, or Contacts. The object that you choose affects the value in the Account Engagement Integration ID field.

## Discover Calculated Insights in Data 360

You can use a calculated insight to define and calculate multidimensional metrics in Data 360 based on prospect data or email engagement data from Account Engagement. You can also use calculated insights to define segment criteria.

For more information, see [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&language=en_US) and [Calculated Insights in Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_in_segments.htm&language=en_US).