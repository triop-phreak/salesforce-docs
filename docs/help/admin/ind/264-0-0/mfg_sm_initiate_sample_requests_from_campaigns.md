---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9795d4e99b6956777a037484697f5f21738d7fd5da7f5921816c50002f738e81
title: Initiate Sample Requests from Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_initiate_sample_requests_from_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_initiate_sample_requests_from_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2d3cc13b91bb7c33ba976ceb26d9a962b6fbd9e7c837e216b0f3ef4861a8b1d
description: To measure the effectiveness of marketing initiatives, you can initiate a sample request directly from a Campaign record. This allows organizations to track the Campaign-to-Sample-to-Fulfillment rate, providing clear visibility into the ROI of sampling programs.
products:
  - Manufacturing
release: "264"
---
# Initiate Sample Requests from Campaigns

To measure the effectiveness of marketing initiatives, you can initiate a sample request directly from a Campaign record. This allows organizations to track the Campaign-to-Sample-to-Fulfillment rate, providing clear visibility into the ROI of sampling programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55134e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55134e69 ">To convert sample requests to orders: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55134e69 ">Manufacturing Sample Management User</td>

          </tr>
        </tbody>
      </table>

1. Open a Campaign record.
2. Navigate to the Sample Requests related list and click **New**.

The system automatically associates the Campaign with the new Sample Request, ensuring all subsequent Orders are linked back to the original marketing source.