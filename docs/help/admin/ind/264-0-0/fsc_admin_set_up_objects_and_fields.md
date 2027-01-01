---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba5747c4168b85bfde0e94b7b3f9038d4f0fa12bf9f8754475f5b217a7ad9550
title: Set Up Revenue Source Objects and Fields for Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_objects_and_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_objects_and_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84dffeb0968c2bb3cc4b06929c5cea1dfab28e44c6d0c75be852048c1122caba
description: Select the objects and fields that store opportunity and product-related information. Then initiate a request to create a CRM Analytics app for the configuration.
products:
  - Financial Services
release: "264"
---
# Set Up Revenue Source Objects and Fields for Analytics

Select the objects and fields that store opportunity and product-related information. Then initiate a request to create a CRM Analytics app for the configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80643e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80643e63 ">To set up objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80643e63 ">RI for Fins Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Revenue Management Setup page, from the Configure Objects and Categories step, click **Set Up Objects**.
2. From the Revenue Data Source list, find and select the standard or custom object that stores opportunity information.
3. Provide account and user details.
    1. From the Account Reference list, find and select the field that’s a reference (lookup) to the account information.
        
        If there are multiple accounts, select a field that’s a reference to the primary account.
    2. From the User Reference list, find and select the field that’s a reference (lookup) to the user ID information of the account owner.
4. To provide the product-related information from the Revenue Data Source selected in step 2, follow these steps:
    1. For Product Source, select **From Revenue Data Source**.
    2. From the Product list, find and select the field from Revenue Data Source that’s either a reference (lookup) to the product or the value that represents the product name.
    3. If the Product selected is a reference (lookup) to the product, from the Product Name list, find and select the field that stores the product name.
5. To provide the product-related information from an object other than the Revenue Data Source selected in step 2, follow these steps:
    1. For Product Source, select **From Other Objects**.
    2. From the Product Data Source list, find and select the object that stores both Opportunity and Product details. For example, OpportunityProduct.
    3. From the Revenue Data Source Reference list, find and select the field from the Product Source object that has a reference (lookup) to the Revenue Data Source object.
    4. From the Product list, find and select the field from Revenue Data Source that’s either a reference (lookup) to the product or the value that represents the product name.
    5. If the Product selected is a reference (lookup) to the product, from the Product Name list, find and select the field that stores the product name information.
6. Save your changes.