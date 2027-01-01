---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3893abe7d2a4c1d29d70771ae9ec09a99c2511960d256e70831166f40fa6d26
title: Create Account Merge Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_account_merge_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_account_merge_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0890c57608159d4dbb0efba0c710f72a93cbe776c3f88058477c5107cd4e6275
description: A merge request record represents a mapping of consolidated and merged accounts. You can create multiple mappings by creating merge request records. These records are further used in ‌batch-job processing.
products:
  - Life Sciences
release: "264"
---
# Create Account Merge Requests

A merge request record represents a mapping of consolidated and merged accounts. You can create multiple mappings by creating merge request records. These records are further used in ‌batch-job processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162437e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162437e68 ">To run merge account jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162437e68 ">
              <p>Life Sciences Core</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Merge Requests**.
2. Click **New**.
3. Select **Account** as the object type.
4. Select **Requested** as the status.
5. Enter a value for Winning Record Identifier or Winning External Record Identifier.
6. Enter a value for Losing Record Identifier or Losing External Record Identifier.
7. Select **Override Blank Values** if you want to include fields from a merged account when consolidated account field values are blank.
8. Save your changes.