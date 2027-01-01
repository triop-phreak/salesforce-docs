---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 627170c57ec141f4dc28a09d86640e011f5d5245d6d8e9e332f3709a7000786e
title: Add Benefits to Patients for Home Visit Budgeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_add_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_add_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9db100f025e6dce25661914a562c82b39bcb680bed31124ccf5a335dd1b99c46
description: As a care coordinator, you can add home healthcare benefits for your patient when you calculate the final budget. Depending on the patient's healthcare requirements, you can add a benefit from the product catalog or create a custom benefit.
products:
  - Health
release: "264"
---
# Add Benefits to Patients for Home Visit Budgeting

As a care coordinator, you can add home healthcare benefits for your patient when you calculate the final budget. Depending on the patient's healthcare requirements, you can add a benefit from the product catalog or create a custom benefit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212358e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212358e62 ">To add benefits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212358e62 ">Home Health Quote</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can manage budgets and quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Budget tab, get the benefits and quotes for a patient.
4. Add a benefit from the product catalog.
    1. In the Benefits section, click **Add Benefit**.
    2. Select a category, catalog, and the product or service for the home visit.
        
        Only products of the Home Health Product record type are covered as benefits and are available for selection.
    3. Enter the unit count.
        
        The unit price and the total price for the product or service appear. The price amount is based on the price book and price book entry that your Salesforce admin configured for your org.
    4. Save your changes.
        
        Home Health adds the benefit for the patient and lists it in the Benefits section.
5. Create a custom benefit if the benefit isn't available in the product catalog.
    1. In the Benefits section, click **Create Custom Benefit**.
    2. Enter the name of the product or service for the home visit.
    3. Enter the unit count and unit price.
        
        The total price for the product or service appears.
    4. Save your changes.
        
        Home Health adds the custom benefit for the patient and lists it in the Benefits section.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)