---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60a780f3f268bc6cba91d14a7bb3e1507ef66dba3bc03714c49427726f254d17
title: Update List Member Count with Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_update_count_with_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_update_count_with_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ed515c742e84f7872902b7c2c1a0bd81ba39d0fb1a4c7472c64b84a9b3f1b19
description: List creators must run the List Member Count API to get the latest count of list members if these members are added to the list through APEX code or Connect API. Use a flow with HTTP Callout action to invoke the List Member Count API, which is a no-code approach and helps you to update the list member count easily and quickly.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Update List Member Count with Flow

List creators must run the List Member Count API to get the latest count of list members if these members are added to the list through APEX code or Connect API. Use a flow with HTTP Callout action to invoke the List Member Count API, which is a no-code approach and helps you to update the list member count easily and quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11373e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11373e60 ">To create a flow to invoke the List Member Count API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11373e60 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Query for Datapipelines User</p>
            </td>

          </tr>
        </tbody>
      </table>

Use the HTTP Callout to update the latest list count in Salesforce via Flow Builder without using code. After you configure the HTTP Callout action in a flow, Flow Builder auto-generates an external service registration, an invocable action, and an Apex class that you can use to create an Apex-defined resource for flows. See [Configure an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configure.htm&type=5&language=en_US).