---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c61174a79b0e1c878f47d43eab4ec48e334d4840f99cdbc4df0b9bd62bf4b55
title: Visualization of Calculated Insights in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_ci_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_ci_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac4592bdf754994799379bd993fb3872c1064629908e9ededd6c6b47d97d561c
description: The DataCloudVisualizationCalculatedInsightsParentCard flexcard shows values from up to eight calculated insights. Use this flexcard to track key multidimensional metrics related to an account, an asset, a contact, or any other part of your business. Add the flexcard to the desired record page. Then, specify the source, display name, unit of measure, and help text for each calculated insight value that you want to show. For example, you can create calculated insights that measure key performance indicators for an account, such as average deal size, deal closure level, engagement level, and opportunity win rate. You can then add the flexcard on the Account page, and specify the calculated insights as the visualization source.
products:
  - Manufacturing
release: "264"
---
# Visualization of Calculated Insights in Manufacturing Cloud

The DataCloudVisualizationCalculatedInsightsParentCard flexcard shows values from up to eight calculated insights. Use this flexcard to track key multidimensional metrics related to an account, an asset, a contact, or any other part of your business. Add the flexcard to the desired record page. Then, specify the source, display name, unit of measure, and help text for each calculated insight value that you want to show. For example, you can create calculated insights that measure key performance indicators for an account, such as average deal size, deal closure level, engagement level, and opportunity win rate. You can then add the flexcard on the Account page, and specify the calculated insights as the visualization source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

You can specify these properties in the Lightning App Builder for each calculated insight value that appears on the card.

 
| Property | Description |
| --- | --- |
| Calculated Insight Name | The API name of the calculated insight that’s the source of the metric value. |
| Calculated Insight Display Name | The name for the metric that’s displayed on the card. |
| Calculated Insight Unit of Measure | The unit of measure for the metric value. |
| Calculated Insight Help Text | The help text that’s displayed as a tooltip when a user hovers over the Info icon next to the metric. |