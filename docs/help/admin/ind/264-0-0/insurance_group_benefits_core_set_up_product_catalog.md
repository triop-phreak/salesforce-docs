---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bbdae70edc4acee648b46e084ca81372774d30b9406ab141834e28243974ec2
title: Create a Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_set_up_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_set_up_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 396cedf8b3c8b524c5def9600d543f3ddf4902a59d350f1bccc7e5f10c0b922c
description: Define your product offerings in Product Catalog Management by creating product catalogs. Set up a catalog to organize all group insurance products in one place. You must create at least one product catalog. For example, you can create a Group Insurance catalog that holds medical, dental, and vision plans. Brokers and administrators use a product catalog to browse and configure products during quoting.
products:
  - Insurance
release: "264"
---
# Create a Product Catalog

Define your product offerings in Product Catalog Management by creating product catalogs. Set up a catalog to organize all group insurance products in one place. You must create at least one product catalog. For example, you can create a Group Insurance catalog that holds medical, dental, and vision plans. Brokers and administrators use a product catalog to browse and configure products during quoting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88593e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88593e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88593e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Catalogs**.
2. On the Catalogs list view, click **New**.
3. In the New Catalog window, enter these details.
    
    - Name: Group Insurance
    - Description: Catalog for all group insurance products, such as medical, dental, and vision plans
    - Catalog Code: GroupInsurance
    - Effective Start Date: today’s date
    - Effective End Date: Select a future date
    - Catalog Type: Sales
4. Save your changes.