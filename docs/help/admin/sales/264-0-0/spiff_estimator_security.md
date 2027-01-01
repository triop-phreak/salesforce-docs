---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724d073ebc8c4948ff327c5600ed74947a8a53cc8a04e37b308a9e42305eb2dc
title: Specify Security Settings for the Salesforce Spiff Commission Estimator Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5df6f027a260b2174a40e0604d9ff7cf77b04bc1b3fd618815da2df3d9727455
description: To set field-level and object-level security on the Quote, Quote Line, Opportunity, and Opportunity Product objects for users who make commission callouts to Salesforce Spiff, create another permission set.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Specify Security Settings for the Salesforce Spiff Commission Estimator Objects and Fields

To set field-level and object-level security on the Quote, Quote Line, Opportunity, and Opportunity Product objects for users who make commission callouts to Salesforce Spiff, create another permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94312e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94312e76 ">To create Salesforce permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94312e76 ">
              <p>(Salesforce) Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94312e76 ">To assign Salesforce permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94312e76 ">(Salesforce) Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip If users already have permission through a permission set or profile, skip these steps.

1. Create a permission set with the API Name Commission\_Fields\_Access and that uses the Salesforce license type.
    
    See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. After you save the permission set, go to the permission set details and click **Object Settings**.
3. Search or browse for the Quote object, click **Edit**, turn on Read Access for these fields, and save your changes.
    
    ![Settings for the Quote object on a permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_quotes_object_settings.png)
    
    - All the custom commission estimation fields you added to the Quote object
    - The standard fields Id, Name, OwnerId, LastModifiedById, LastModifiedDate, SystemModstamp, LastReferencedDate, LastViewedDate, CreatedById, CreatedDate, and CurrencyIsoCode
4. Repeat the previous step for the Quote Line, Product, and Product Opportunity objects.
5. Assign the permission set to all users who make callouts to Spiff for commission estimation.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).