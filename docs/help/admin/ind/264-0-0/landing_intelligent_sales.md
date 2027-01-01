---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3417d9eb647a8ac5b88df754fe1eef10c17a36444f1a856ce0078469f5cb8606
title: Set Up Intelligent Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/landing_intelligent_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.landing_intelligent_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90505272bd1afb7ac44042ee4824c0cbddf14c96ce71e1c3238f02bcad96531c
description: Maximize productivity for your sales teams by giving them the tools required to efficiently plan and execute their surgical case visits and cycle counts. Give your teams valuable insight into field inventory and impacted revenue, with visits-based product availability projections.
products:
  - Life Sciences
release: "264"
---
# Set Up Intelligent Sales

Maximize productivity for your sales teams by giving them the tools required to efficiently plan and execute their surgical case visits and cycle counts. Give your teams valuable insight into field inventory and impacted revenue, with visits-based product availability projections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

If someone has a product shortfall, they can request a product transfer from a nearby inventory. Reps can also blaze through cycle counts with fewer errors using their mobile devices.

- **[User Personas for Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales.htm&release=264.0.0&type=5)**  
    Working with Intelligent Sales incorporates three types of activities. The optimal way to use Intelligent Sales is to divide and conquer these activity types with different user personas.
- **[The Intelligent Sales Data Model](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_data_model.htm&release=264.0.0&type=5)**  
    Intelligent Sales uses many objects to work its magic for your sales teams. But not all user roles interact directly with these objects. Admins interact with them more than sales reps or other field-oriented roles.
- **[Visit Types in Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_types_of_visits.htm&release=264.0.0&type=5)**  
    Intelligent Sales helps your sales reps and sales operations teams schedule visits for your business. Visits can be either surgical case visits for your reps to sell their products, or cycle count visits for your reps to audit their inventories. Visit types are created using the Work Type object.
- **[Enable Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_enable.htm&release=264.0.0&type=5)**  
    Before your users can use Intelligent Sales, you must enable the Intelligent Sales and Visit Inventory Management org prefs in your Salesforce org.
- **[Assign Permission Sets for Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_permissions.htm&release=264.0.0&type=5)**  
    Assign the Action Plans and Industries Visits permission sets to your users so that they can use Intelligent Sales. Also assign the Health Cloud Starter (for Life Sciences Cloud) or Health Cloud Foundation (for Health Cloud) permission set.
- **[Set Up Visit and Inventory Access](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_profiles.htm&release=264.0.0&type=5)**  
    Set up the right object permissions so that users access just the visits and inventories they’re responsible for. You can use Sharing Settings and custom Apex triggers to set up access.
- **[Use External Data Sources for Expected Quantity in Cycle Counts](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_cycle_count_apex.htm&release=264.0.0&type=5)**  
    Expected quantities in cycle counts are automatically calculated from product item records in Intelligent Sales. However, if you need to use external data sources for these numbers, use our IFetchInventoryCount Apex Interface with your own custom Apex classes and methods.
- **[Configure the Page Layouts and Picklist Values for Product Transfer, Product, and Location](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_pt_layout.htm&release=264.0.0&type=5)**  
    Configure the page layouts of Product Transfer, Product, and Locations, and add picklist values for different location types. You must make these changes before your users start using Intelligent Sales.
- **[Set Up Data for Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_set_up_data.htm&release=264.0.0&type=5)**  
    To help your users get the most out of Intelligent Sales, make sure that your Salesforce org is set up with the right data.
- **[Intelligent Sales Sample Flows for Field Inventory Management](https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_field_inventory_mgmt_sample_flows_.htm&release=264.0.0&type=5)**  
    Manage your serialized inventories using the Intelligent Sales Sample Flows for Field Inventory Managements. Capture and fulfill product requests and ensure all products are accounted for by performing cycle counts with built-in business processes designed to optimize field inventory management. To ensure that the flows meet your business’ unique needs, flows are customizable.
- **[Use Intelligent Sales](https://help.salesforce.com/s/articleView?id=ind.is_intelligent_sales.htm&release=264.0.0&type=5)**  
    Intelligent Sales helps organizations that produce and sell medical devices to make their sales and inventory management processes more efficient. Sales ops teams can use the desktop app to schedule surgical case visits and cycle counts for their sales reps in the field. Sales reps can use the mobile app to schedule and perform their own surgical case visits and cycle counts.