---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fadc0de0fdab9968caf2f614ba4d2634ad59532b36bb557c2b02c9ea9761ae4a
title: Set Up and Customize the Communications Timeline with Asset_Timeline API Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_and_customize_the_communications_timeline_with_asset_timeline_api_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_and_customize_the_communications_timeline_with_asset_timeline_api_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c8f9936d98a7f2e53daac1a5b34cff3427a97bd6a4bf70101f513882d5b177
description: A timeline shows the data in a base object along with its related objects so that users can visually understand the sequence of events over time. Decide what information appears on the timeline by choosing the base object and the related objects.
products:
  - Communications
release: "264"
---
# Set Up and Customize the Communications Timeline with Asset\_Timeline API Name

A timeline shows the data in a base object along with its related objects so that users can visually understand the sequence of events over time. Decide what information appears on the timeline by choosing the base object and the related objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30591e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e71 ">To set up and customize a timeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e71 ">
              <p>Business Process For Communication</p>
              <p>AND</p>
              <p>Industry Service
                Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Console for Communications</p>
            </td>

          </tr>
        </tbody>
      </table>

In Communications Service Console, we have preconfigured the timeline that has the API name, Asset\_Timeline with these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30591e117">OBJECT TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30591e120">OBJECT NAME</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OBJECT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e117 ">Base Object</td>

            <td data-label="OBJECT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e120 ">Asset</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e117 ">Related Objects</td>

            <td data-label="OBJECT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d30591e120 ">
              <p>Engagement Topic</p>
              <p style="margin-bottom:0;">Record Alert</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
2. Click ![Action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/actions_icon_esm.png) to expand the Actions menu for the timeline that you want to customize, select **Deactivate**.
    
    You can now edit the timeline.
3. Select **Edit**, and configure the timeline as needed.
4. Activate your timeline.

#### See Also

- [How Timeline Works in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline_background.htm&language=en_US)