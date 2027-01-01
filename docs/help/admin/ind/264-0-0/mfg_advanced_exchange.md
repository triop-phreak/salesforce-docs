---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d63a86af38052fbf108759e371cc225fe61650a2f3159a30afea48845dbeec67
title: Set Up Advanced Exchange in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_advanced_exchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_advanced_exchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba641da4cf07504719dd9e49ddeb93d8382577652021955baaefb6716e6a83d
description: Advanced Exchange simplifies return and replacement requests for defective products or parts. Field technicians and service managers capture the product details and start both the return and the replacement in one workflow.
products:
  - Manufacturing
release: "264"
---
# Set Up Advanced Exchange in Manufacturing Cloud

Advanced Exchange simplifies return and replacement requests for defective products or parts. Field technicians and service managers capture the product details and start both the return and the replacement in one workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83883e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83883e72 ">To set up Advanced Exchange:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83883e72 ">Service Part Return Management permission set AND Manage Users AND Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83883e72 ">To create advanced exchange requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83883e72 ">Service Part Return Management permission set</td>

          </tr>
        </tbody>
      </table>

**Use case:** A technician finds that a customer’s control board has failed. From the work order, they create an advanced exchange request that ships a replacement board right away and creates a return for the defective one.

1. Assign the Service Part Return Management permission set to admins, field technicians, and service managers.
    
    See [Advanced Exchange Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_permission_sets.htm&type=5&language=en_US).
2. Turn on Asset Service Lifecycle Management, and make sure that work orders have a price book, contact and location details, and work order line items for the products involved.
    
    See [Prerequisites for Advanced Exchange](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_prerequisities.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Advanced Exchange](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_parent.htm&type=5&language=en_US)
- [Advanced Exchange Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_workflow.htm&type=5&language=en_US)
- [Create an Advanced Exchange Request](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_request.htm&type=5&language=en_US)