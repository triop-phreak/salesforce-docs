---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a88337427a539fb7ae7a9c5eb36e5a76054f2c42abc1a3db119d7d62643ad2b
title: Create a Product Service Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_create_psc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_create_psc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1faf78ee5cdc7bcd5287d0ed41189a2095ddf16b13c36585e16d01a3635fdff1
description: Service managers can create product service campaigns to define the activities to be performed on products, such as recalling, upgrading, modifying, or servicing assets. Each product service campaign has a fixed duration and a priority that helps companies assess the scale and impact of the campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign

Service managers can create product service campaigns to define the activities to be performed on products, such as recalling, upgrading, modifying, or servicing assets. Each product service campaign has a fixed duration and a priority that helps companies assess the scale and impact of the campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20881e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20881e70 ">To create a product service campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20881e70 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Service Campaigns**, and then click **New**.
2. Enter the name of the product service campaign.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note
    
    Note: If you are using a Product Service Campaign Definition record for the product service campaign, refer to the Product field on the Product Service Campaign Definition record.
    
    Search and select the product that’s the focus of the product service campaign.
4. Select the status of the product service campaign.
    - New
    - In Progress
    - On Hold
    - Completed
    - Closed
    - Cannot Complete
    - Canceled
5. Select the priority of the product service campaign.
    - Low
    - Medium
    - High
    - Critical
6. Select the Product Service Campaign Definition to associate with the product service campaign.
7. Enter a description for the product service campaign.
8. Enter the start and end dates for the product service campaign.
9. Select a type for the product service campaign.
    
    For example, you can select a type such as Modification, Recall, Service, or Upgrade.
10. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note
    
    Note: Map multiple work types for a product service campaign by using Product Service Campaign Work Type records from the related list of your Product Service Campaign Definition record instead of using the work type field on the Product Service Campaign record.
    
    Search and select the work type to be associated with the product service campaign.
    
    A work type is a template for work orders that helps you standardize your work processes.
11. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_example.png)

Example

A service manager creates a product service campaign to recall their Generator A23 product.

- Product Service Campaign Name: Generator A23 Recall 2024
- Product: Generator A23
- Status: New
- Priority: Critical
- Description: A product service campaign to recall all Generator A23 due to overheating batteries.
- Start Date: March 20, 2024
- End Date: July 5, 2024
- Type: Recall

Add items to your product service campaign.