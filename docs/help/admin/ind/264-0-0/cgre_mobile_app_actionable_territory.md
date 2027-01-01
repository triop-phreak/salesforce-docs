---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e92c6369573005c5da594c1dc651334566c6e9fb9d09ef0218d244e765683671
title: Set Up your Org with Actionable List and Territory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_actionable_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_actionable_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e175b4ebcf2b28abc72616c47d6a7f01b00355eb2a6b93003c43af6393b612
description: Prepare your org by setting up Actionable List and Territory Management features required alongside Retail Execution.
products:
  - Consumer Goods
release: "264"
---
# Set Up your Org with Actionable List and Territory Management

Prepare your org by setting up Actionable List and Territory Management features required alongside Retail Execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4039e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4039e52 ">To set up your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4039e52 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

To assign the permission set licenses for actionable list:

1. From Setup, enter Users in the Quick Find box, and then select **Users**.
2. Select the user who requires access.
3. In the Permission Set License Assignments related list, click **Edit Assignments**.
4. Select the Actionable Segmentation and Data Pipelines Add On User permission set licenses.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note Assign these permission set licenses before enabling Data Pipelines or Actionable Segmentation.
6. From Setup, in the Quick Find box, enter Territory Settings, and then select **Territory Settings**.
7. Turn on **Enable Sales Territory**.
8. In the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**.
9. Turn on **Enable Translation Language Settings**.
10. In the Quick Find box, enter Data Pipeline, and then select **Getting Started**.
11. Turn on **Enable Data Pipeline**.
12. In the Quick Find box, enter Actionable Segmentation Settings, and then select **Actionable Segmentation Settings**.
13. Turn on **Enable Actionable Segmentation**.
14. Save your changes.