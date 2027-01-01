---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9595b615e9341b388620cfb038723a63d4659ded50c4d96a94f620bb35b2afdb
title: Create Field Service Work Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_wo.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_wo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 189899798e0eeef3e6e642a6ffd99fea0d04907a5cec8e6e69f05da70b20e1d4
description: Create work orders to track work that your team does for customers.
products:
  - Field Service
release: "264"
---
# Create Field Service Work Orders

Create work orders to track work that your team does for customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49693e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">To create work orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">Create on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">To view work order line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">Read on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">To create, update, or delete work order line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49693e72 ">Edit on work orders</td>

          </tr>
        </tbody>
      </table>

1. From the Work Orders tab or the Work Orders related list on a record, click **New**.
2. Optionally, select a work type. Work types are templates that auto-populate these settings on work orders:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Duration</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Duration Type</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Minimum Crew Size</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Recommended Crew Size</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Service Report Template</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Skill Requirements</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Products Required</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Auto-creation of a service appointment</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Attached knowledge articles</strong></td></tr></tbody></table>
3. Enter the address for the work order. The work order’s service appointments and line items inherit its address, though the address on line items can be updated.
4. Optionally, to link each work order line item to a price book entry (product), select a price book.
5. To track pricing on work orders, enter the tax amount. For example, in a work order whose total price is $200, enter 20 to apply a 10 percent tax. You can enter a number with or without the currency symbol and use up to two decimal places.
6. Complete the remaining [fields](https://help.salesforce.com/s/articleView?id=service.fs_work_order_fields.htm&release=264.0.0&type=5 "Work orders have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.") as needed.
7. Save your work.
8. Optionally, add details in the work order’s related lists.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Work Order Line Items</strong></td><td class="slds-cell-wrap">Subtasks or steps that must be performed to complete the work order. Line items can be marked as completed one by one, and can each have their own active service appointment, work type, and required skills and products. Pricing details like discounts and unit price are set at the line item level.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Child Work Orders</strong></td><td class="slds-cell-wrap">Child records of the work order, which are useful in complex jobs.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Service Appointments</strong></td><td class="slds-cell-wrap">Records of visits to the customer. Work orders and work order line items can have multiple service appointments. To create a service appointment at the same time as the work order, select Auto-Complete Service Appointment on the associated work type.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Products Required</strong></td><td class="slds-cell-wrap">Inventory require to complete the work order. For details, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_products_required.htm&amp;release=264.0.0&amp;type=5" title="If a work order needs to be completed by a carpenter with a hand saw, don’t assign it to an electrician with a voltmeter! Add products required to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.">Track Required Inventory in Field Service</a>.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Skill Requirements</strong></td><td class="slds-cell-wrap">Skills required to complete the work order. For help, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&amp;release=264.0.0&amp;type=5" title="Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.">Add Required Skills to Work Orders or Work Types for Field Service</a>.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Articles</strong></td><td class="slds-cell-wrap">Relevant knowledge articles.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Resource Preferences</strong></td><td class="slds-cell-wrap">Service resource for the work order that’s preferred, required, or excluded. Resource preference is set based on the resource preference on the work order’s asset, location, or account, in that order. Salesforce sets the preference using the first resource preference it finds on asset, then location, then account. If a resource preference exists, Salesforce doesn’t create a new one.</td></tr></tbody></table>

- **[Add Service Resource Preferences in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_resource_preferences.htm&release=264.0.0&type=5)**  
    Designate certain service resources as preferred, required, or excluded on accounts, assets, locations, work orders, and work order line items. Ensure great customer service by matching the best worker to the job.
- **[Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5)**  
    Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.
- **[Attach Knowledge Articles to Work Orders or Work Types](https://help.salesforce.com/s/articleView?id=service.fs_attach_articles.htm&release=264.0.0&type=5)**  
    Interact with knowledge articles on Field Service work orders, work order line items, and work types.
- **[Guidelines for Creating Work Orders for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_guidelines.htm&release=264.0.0&type=5)**  
    Work orders help you track tasks to be performed on a product. Learn how to create and manage work orders.
- **[Work Order Pricing Guidelines for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_pricing.htm&release=264.0.0&type=5)**  
    Work orders and work order line items have several price-related settings. Learn about these settings and how to apply them to your business.
- **[Troubleshooting Work Order Generations in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_troubleshooting_work_order_generation.htm&release=264.0.0&type=5)**  
    If work orders aren’t generating as expected these guidelines can help you resolve any issues.

#### See Also

- [Work Order Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_fields.htm&release=264.0.0&type=5 "Work orders have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Customize Work Order Settings for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_wo_settings.htm&release=264.0.0&type=5 "To control how your team works with work orders and work types, customize page layouts and assign user permissions.")
- [_Trailhead_: Field Service Center Customization](https://trailhead.salesforce.com/content/learn/modules/field_service_center?trail_id=field_service)