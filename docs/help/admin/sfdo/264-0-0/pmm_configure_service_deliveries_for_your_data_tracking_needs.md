---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cece806ec480b33f5db467192db434da303590b90dc2604df08da7fe09cef33
title: PMM Customize Create Service Delivery Fields on Bulk Service Delivery Tool (BSDT)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_configure_service_deliveries_for_your_data_tracking_needs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 046b2f0c2165725d499dd791c37d2a83506d3a2fb3863e1e8c7adb732b03429f
description: Add organization accounts or custom objects to program engagements and service deliveries, and and customize recipients on bulk service deliveries, quick actions, and record naming.
products:
  - Nonprofit
release: "264"
---
# PMM Customize Create Service Delivery Fields on Bulk Service Delivery Tool (BSDT)

Add organization accounts or custom objects to program engagements and service deliveries, and and customize recipients on bulk service deliveries, quick actions, and record naming.

- **[Add Organization Accounts or Custom Objects to Program Engagements and Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Create relationships between your Organization Account or custom object and Program Engagements or Service Deliveries.
- **[Customize Recipients on Bulk Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Customize Bulk Service Deliveries to use Household Account, an Organization Account, a custom object, or to remove Client.
- **[Customize Quick Actions](https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Services, Program Engagements, and Contacts have a Create New Service Delivery quick action that allows users to create a new Service Delivery from individual records. Customize the quick action for each object to reflect an Organization Account, Household Account, or a custom object.
- **[Customize Record Naming](https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Program Engagements and Service Deliveries are automatically named to reflect the associated Client.

## Add Organization Accounts or Custom Objects to Program Engagements and Service Deliveries

Create relationships between your Organization Account or custom object and Program Engagements or Service Deliveries.

If you haven't already set up a custom object, see ​[Create a Custom Object](https://help.salesforce.com/articleview?id=dev_objectcreate_task_parent.htm&type=5)​ before continuing.

### Add Organization Accounts or Custom Objects to Program Engagements

By default, Program Engagements support Clients and Household Accounts, but you can add an Organization Account or custom object by creating a relationship.

1. In Setup, click the **Object Manager** tab, then click **Program Engagement**.
2. Click **Fields & Relationships**.
3. Click **New**.
4. Select **Lookup Relationship**, then click **Next**.
5. Select an object:
    
    - For a custom object, select the custom object.
    - For Organization Account, select **Account**.
6. Click **Next**.
7. In Field Label, enter a name for the field that reflects the recipient, such as the name of the custom object or the type of organization.
8. If you want, enter additional details, then click **Next**.
9. Set appropriate field-level security, then click **Next**.
10. Select the Program Engagement Layout, then click **Next**.
11. Optionally, deselect **Add Related List** next to a page layout name if you don't want to add the object's related list.
12. Save.

To remove fields you don’t plan to use, edit the Case Management Program Engagement Layout page layout. See [Page Layouts](https://help.salesforce.com/articleview?id=customize_layout.htm&type=5) in Salesforce Help.

### Add Organization Accounts or Custom Objects to Service Deliveries

By default, Service Deliveries support Clients and Household Accounts, but you can add an Organization Account or custom object by creating a relationship.

1. In Setup, click the **Object Manager** tab, then click **Service Delivery**.
2. Click **Fields & Relationships**.
3. Click **New**.
4. Select **Lookup Relationship**, then click **Next**.
5. Select an object:
    
    - For a custom object, select the custom object.
    - For Organization Account, select **Account**.
6. Click **Next**.
7. In Field Label, enter a name for the field that reflects the recipient, such as the name of the custom object or the type of organization.
8. If you want, enter additional details, then click **Next**.
9. Set appropriate field-level security, then click **Next**.
10. Select the Service Delivery Layout, then click **Next**.
11. Optionally, deselect **Add Related List** next to a page layout name if you don't want to add the object's related list.
12. Save.

To remove fields you don’t plan to use, edit the Service Delivery Layout page layout. See [Page Layouts](https://help.salesforce.com/articleview?id=customize_layout.htm&type=5) in Salesforce Help.

## Customize Recipients on Bulk Service Deliveries

Customize Bulk Service Deliveries to use Household Account, an Organization Account, a custom object, or to remove Client.

If your organization uses a custom object or Organization Account, complete the steps in [Add Organization Accounts or Custom Objects to Program Engagements and Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.pmm_configure_service_deliveries_for_your_data_tracking_needs.htm&release=264.0.0&type=5 "Create relationships between your Organization Account or custom object and Program Engagements or Service Deliveries.") first.

1. In Setup, click the **Object Manager** tab, then click **Service Delivery**.
2. Click **Fields Sets**.
3. Click **Bulk Service Deliveries**.
4. Drag fields to and from the palette and **In the Field Set**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_important.png)
    
    Important Don't remove the Service field. The options available in each field are filtered based on user selections in the Program Engagement and Service fields, so we recommend Program Engagement as the first field and Service as the second field, regardless of which fields you add or remove.
    
    - To remove Clients, remove the Client field.
    - For households, add the Household Account field and optionally add the Household Benefit field.
    - For Organization Accounts, add the lookup field to the Organization Account, which may be named Account or may have a custom name. Remove the Client field to use an Organization Account.
    - For a custom object, add the lookup field to the custom object.
    - If you don't use Program Engagements because you don't track recipients of your services, you can remove Program Engagements.
5. To make a field required, click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/resources-product/images/wrench.png) next to the field, then select **Required**.
6. Click **Save**.

## Customize Quick Actions

Services, Program Engagements, and Contacts have a Create New Service Delivery quick action that allows users to create a new Service Delivery from individual records. Customize the quick action for each object to reflect an Organization Account, Household Account, or a custom object.

1. In Setup, click the **Object Manager** tab, then click **Service**.
    
    Click **Buttons, Links, and Actions**.
2. Click **Create New Service Delivery**.
3. Click **Edit Layout**.
4. Drag the fields to and from the palette and the layout.
    
    - To remove Clients, remove the Client field.
    - For households, add the Household Account field.
    - For Organization Accounts, add the lookup field to the Organization Account, which may be named Account or may have a custom name.
    - For a custom object, add the lookup field to the custom object.
5. Click **Save**.
6. Repeat these steps, but in step 3, click **Program Engagement** to update the quick action on Program Engagements.
7. If you use Contacts, optionally repeat these steps, but in step 3, click **Contact**. You can only add Household Account to Contact.

## Customize Record Naming

Program Engagements and Service Deliveries are automatically named to reflect the associated Client.

Program Engagements follow the format `Contact Name Start Date: Program Name` and Service Deliveries follow the format `Contact Name Start Date: Service`.

To change Program Engagement and Service Delivery names to reflect non-Client recipients, see [Customize Record Naming](https://help.salesforce.com/s/articleview?id=sfdo.pmm_cust_process_builder_automation.htm&type=5).