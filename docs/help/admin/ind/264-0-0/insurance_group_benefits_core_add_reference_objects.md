---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52dde50b0d008c8433711bbcda767de0957005ee1768193285c61e968145fb4e
title: Add Reference Objects for Extended Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_add_reference_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_reference_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c9709a45beb050bd552d4ab6a7ce96798d19ebb898fd8f2c2efb62f64e9efa5
description: Extended attributes use census objects to supply product attribute values dynamically. To enable this, first add the relevant census objects to the reference object picklist.
products:
  - Insurance
release: "264"
---
# Add Reference Objects for Extended Attributes

Extended attributes use census objects to supply product attribute values dynamically. To enable this, first add the relevant census objects to the reference object picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98482e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98482e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98482e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. In the object manager, find and select **Product Classification Attribute**.
2. Navigate to Fields & Relationships and open the Reference Object field.
3. In Reference Object Picklist Values section, click **New**.
4. Enter the API names of the Group Census Member and Group Census Group Class Summary objects.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip You can find the API name of the object by searching for the object in Object Manager
5. Save your changes.