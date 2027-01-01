---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc231f7fdd695ac3530ad116526de46e6747cf11ff15dfeb78cc78da366b5306
title: "Example: Allocating Carbon Credits"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_example_allocating_carbon_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_allocating_carbon_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e495c393ac973be314ddf71e0445db4be97938aad876c6bafac028c359d9fff2
description: Let’s see how to allocate carbon credits to offset unavoidable emissions.
products:
  - Net Zero
release: "264"
---
# Example: Allocating Carbon Credits

Let’s see how to allocate carbon credits to offset unavoidable emissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43807e72">Permission
              Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43807e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43807e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span>
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

As a Net Zero Cloud Manager:

1. Select an annual emissions inventory that aggregates emissions across your company’s assets and procurement activities for a year. You can map your company’s emissions generating activities to the greenhouse gas categories. For example, Annual Emissions Inventory 2018 record indicates the emissions recorded for these emissions activities:
    
    - Scope 1 Emissions from Commercial Buildings (tCO2e) = 20,000.00
    - Scope 2 Location-Based Emissions from Data Centers (tCO2e) = 30,000.00
    - Scope 3 Emissions from Business Travel (tCO2e) = 60,000.00
    - Scope 3 Emissions from Upstream Transportation and Distribution (tCO2e) = 20,000.00
    
    ![Example annual emissions inventory record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_annual_emissions_inventory.png)
2. Create carbon credit project records for projects you would like to support. For example,
    
    - Green Arizona plants trees that remove carbon from the atmosphere as the trees grow.
    - Global Wind builds a wind farm to lower reliance on fossil fuels.
    - See [Manage Carbon Credits](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_carbon_credits.htm&release=264.0.0&type=5 "Manage your carbon credits by creating a carbon credit project and creating a sustainability credit record.").
3. Create sustainability purchase records of type Carbon Credits for these carbon credit projects. For example:
    
    - Purchase record 1 for Green Arizona
    - Purchase record 2 for Global Wind
4. Create sustainability credit records for the credits purchased. Only sustainability credits in Retired status can be allocated. For example:
    
    - Carbon credits purchased from Green Arizona = 70,000
    - Carbon credits purchased from Global Wind = 100,000
    
    See [Create a Sustainability Credit Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_sustainability_credit_record.htm&release=264.0.0&type=5 "Create a record for all sustainability credits, or carbon credits, that are a part of a sustainability purchase. Sustainability credits can be one of a variety of instruments used in proving positive environmental benefits, such as carbon credits, renewable energy certificates, and so on. Currently, Net Zero Cloud supports accounting for carbon credits only.").
5. Create a carbon credit allocation record for the annual emissions inventory.
    
    Carbon credit allocation item records are automatically created for each emissions activity in the annual emissions inventory. For example, for Allocations 2018 associated with Annual Emissions Inventory 2018, carbon credit allocation item records are created for these emissions activities:
    
    - Scope 1 Emissions from Commercial Buildings (tCO2e) = 20,000.00
    - Scope 2 Location-Based Emissions from Data Centers (tCO2e) = 30,000.00
    - Scope 3 Emissions from Business Travel (tCO2e) = 60,000.00
    - Scope 3 Emissions from Upstream Transportation and Distribution (tCO2e) = 20,000.00
    
    ![Example carbon credits allocation record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_carbon_credit_alloc_items.png)
6. From the actions menu, click Allocate.
7. Select the emissions activities that you want to offset and click **Next**. For example, only these emissions activities are selected to be offset:
    
    - Scope 1 Emissions from Commercial Buildings (tCO2e) = 20,000.00
    - Scope 2 Location-Based Emissions from Data Centers (tCO2e) = 30,000.00
    - Scope 3 Emissions from Business Travel (tCO2e) = 60,000.00
    
    ![Example allocate carbon credits screen 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_alloc_credits_1.png)
8. Search for the carbon credit project from which the carbon credits to be allocated were purchased and click **Next**.
    
    ![Example allocate carbon credits screen 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_alloc_credits_2.png)
9. Review the carbon credits that are automatically allocated to the selected emissions activities, and, if necessary, update the automatically allocated carbon credits, and then click Finish. For example, carbon credits are allocated for these selected emissions activities:
    
    - Scope 1 Emissions from Commercial Buildings (tCO2e) = 20,000.00
        
        Allocated carbon credits = 20,000
    - Scope 2 Location-Based Emissions from Data Centers (tCO2e) = 30,000.00
        
        Allocated carbon credits = 30,000
    - Scope 3 Emissions from Business Travel (tCO2e) = 60,000.00
        
        Allocated carbon credits = 20,000
    
    ![Example allocate carbon credits screen 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_alloc_credits_3.png)
10. The carbon credit allocation item records are automatically updated with the total carbon credits allocated.
11. For carbon credits allocation related to each emissions activity, carbon credit distribution records are automatically created.
    
    ![Example carbon credits allocation items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/sc_carbon_credit_alloc_items2.png)
12. The net emissions are calculated as the difference between the total emissions and the total carbon credits allocated. For example:
    
    Net Emissions (tCO2e) = Total Emissions (tCO2e) - Total Carbon Credits Allocated (tCO2e)
    
    Net Emissions (tCO2e) = 130000 - 70000 = 60000
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:72.69806225236059%"> <col style="width:27.301937747639414%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Scope 1 Emissions from Commercial Buildings (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">20,000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Scope 2 Location-Based Emissions from Data Centers (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">30,000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Scope 3 Emissions from Business Travel (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">60,000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Scope 3 Emissions from Upstream Transportation and Distribution (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">20,000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Total Emissions (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">130000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Total Carbon Credits Allocated (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">-70000</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Net Emissions (tCO2e)</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">60000</td></tr></tbody></table>