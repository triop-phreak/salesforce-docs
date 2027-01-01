---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 614c1f68e4c8f534be63626181df2e70d257a6100144baa0d4d4be9482443845
title: Set Up Record Types and Records for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_budget_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd974e7cf86a6bbb851186ca0fdbb591f40f5fe038a7be90b8c373a795261f4
description: To facilitate a unified quoting and budgeting process, create record types on the Product object and create records on the Product Specification Type and Product Specification Record Type objects. Use Home Health's guided setup to create the record types and records with minimal effort.
products:
  - Health
release: "264"
---
# Set Up Record Types and Records for Home Health

To facilitate a unified quoting and budgeting process, create record types on the Product object and create records on the Product Specification Type and Product Specification Record Type objects. Use Home Health's guided setup to create the record types and records with minimal effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31244e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31244e62 ">To create record types and records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31244e62 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Home Health Settings, and select **Home Health Settings**.
2. In the Set Up Budget for Home Health section, click **Create Record Types and Records**.
3. Click **Create**.
    
    Home Health creates these record types and records:
    
    - The Home Health Service, Home Health Product, Home Health Inventory, and Home Health Travel record types on the Product object.
    - The Home Health Service, Home Health Travel, and Home Health Inventory records on the Product Specification Type object.
    - The Home Health Service, Home Health Travel, and Home Health Inventory records on the Product Specification Record Type object. These records map the Product record type with the respective Product Specification Type record.
4. [Assign the new record types to the user profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US) of care coordinators so that they can handle the budgeting and quoting flow for home visits.
    
    NOTE: If you face any difficulty in completing this task by using Home Health's guided setup, go to Object Manager and manually create the record types and records.
5. Set up data for home healthcare budgeting, as required.
    1. Create Care Limit Type records of metric type Money.
    2. Create Member Plan records of status Active.
    3. Create Coverage Benefit records of status Active. Associate the coverage benefit with the required member plan. Provide a valid start and end date for the benefit.
    4. Create Coverage Benefit Item records of status Active. Associate the item with the required coverage benefit.
    5. Create Coverage Benefit Item Limit records. Associate the item limit with the required coverage benefit item and care limit type. Provide a valid value for the Allowed Limit.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)