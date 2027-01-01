---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4768cdd009eeda4e5008031081c5adba16a6438812fdf949c3c10bf6a10e36
title: Predefined Data Visualization Cards in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_flexcard_predefined_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_flexcard_predefined_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bf6c7870b135430492a5a840d5c244d34c227e06fa17bde9ef65c9a7746e260
description: Explore proof-of-concept visualizations of asset, customer, and case data stored in Data 360 by adding flexcards with preset configurations to record pages. Use these preset flexcards to see the visualizations in action, learn how Data 360 visualization flexcards work, and to plan out your implementation. Add these flexcards to the Asset and the Account record pages using the Lightning App Builder.
products:
  - Manufacturing
release: "264"
---
# Predefined Data Visualization Cards in Manufacturing Cloud

Explore proof-of-concept visualizations of asset, customer, and case data stored in Data 360 by adding flexcards with preset configurations to record pages. Use these preset flexcards to see the visualizations in action, learn how Data 360 visualization flexcards work, and to plan out your implementation. Add these flexcards to the Asset and the Account record pages using the Lightning App Builder.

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

To add the predefined flexcards on a record page, add the Flexcard component to the record page by using the Lightning App Builder. You can either add the flexcard to an existing tab or area of the page, or add the Flexcard component in a new tab inside the Tabs component. In the properties pane for the Flexcard component, specify the name of the flexcard, and then save your changes. You can explore and customize the preset configurations of the flexcard in the properties pane for the Flexcard component.

- **[Data 360 Metrics and Insights Visualization Flexcards for Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_asset.htm&release=264.0.0&type=5)**  
    Add the preset Data 360 visualization flexcards to the Asset record page in the Manufacturing app. These flexcards visualize asset performance and revenue data stored in Data 360. Use the AssetCalculatedInsightsAssetPageParentCard flexcard to visualize data from calculated insights and the AssetDataModelObjectsParent flexcard to visualize data from the Asset Telematics Event data model object. Sales and service managers can use the metrics and visualizations on these flexcards to identify potential issues, prioritize high-performing assets, optimize asset performance, and minimize downtime.
- **[Data 360 Visualization Flexcards for Accounts](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_account.htm&release=264.0.0&type=5)**  
    In the Account record page in the Manufacturing app, Add the preset flexcard that visualizes customer revenue and satisfaction data stored in Data 360. Use the AssetCalculatedInsightsAccountPageParentCard flexcard to visualize data from calculated insights. Sales and service managers can use the metrics on this flexcard to track customer lifetime revenue generated from assets, elevate customer satisfaction, and triage customers based on their lifetime revenue.