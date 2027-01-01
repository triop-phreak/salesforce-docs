---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a903a557423bdc2c955a537c86fa0fa0d7c438b6d48bf663cd82efb619bdcee
title: Customize Service Delivery Fields on Bulk Service Delivery Tool (BSDT)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_configure_service_deliveries_to_fit_your_data_tracking_needs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9924d742e25d908ce5384ad28e97c4fd0917b63f578a9dd51842dae124c3c2da
description: Customize recipients, configure quick actions, customize record naming and more.
products:
  - Nonprofit
release: "264"
---
# Customize Service Delivery Fields on Bulk Service Delivery Tool (BSDT)

Customize recipients, configure quick actions, customize record naming and more.

- **[Add Organization Accounts or Custom Objects to Program Engagements and Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Create relationships between your Organization Account or custom object and Program Engagements or Service Deliveries.
- **[Customize Recipients on Bulk Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Customize Bulk Service Deliveries to use Household Account, an Organization Account, a custom object, or to remove Client.
- **[Customize Quick Actions](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Services, Program Engagements, and Contacts have a Create New Service Delivery quick action that allows users to create a new Service Delivery from individual records. Customize the quick action for each object to reflect an Organization Account, Household Account, or a custom object.
- **[Customize New Case Plans](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
    Create a Case Plan from any object using the New Case Plan button. The button already appears on Contacts, and you can add it to any other object.
- **[Customize Record Naming](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5)**  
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

If your organization uses a custom object or Organization Account, complete the steps in [Add Organization Accounts or Custom Objects to Program Engagements and Service Deliveries](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5 "Create relationships between your Organization Account or custom object and Program Engagements or Service Deliveries.") first.

1. In Setup, click the **Object Manager** tab, then click **Service Delivery**.
2. Click **Fields Sets**.
3. Click **Bulk Service Deliveries**.
4. Drag fields to and from the palette and **In the Field Set**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_important.png)
    
    Important Don't remove the Service field. The options available in each field are filtered based on user selections in the Program Engagement and Service fields, so we recommend Program Engagement as the first field and Service as the second field, regardless of which fields you add or remove.
    
    - To remove Clients, remove the Client field.
    - For households, add the Household Account field and optionally add the Household Benefit field.
    - For Organization Accounts, add the lookup field to the Organization Account, which may be named Account or may have a custom name. Remove the Client field to use an Organization Account.
    - For a custom object, add the lookup field to the custom object.
    - If you don't use Program Engagements because you don't track recipients of your services, you can remove Program Engagements.
5. To make a field required, click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/wrench.png) next to the field, then select **Required**.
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

## Customize New Case Plans

Create a Case Plan from any object using the New Case Plan button. The button already appears on Contacts, and you can add it to any other object.

1. Navigate to a record of the object you want to modify.
2. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then select **Edit Page**.
3. In the list of components, find **New Case Plan Button** and drag it onto the page.
4. Click **Save**.
5. Click **Activate**, then choose how you want to assign the record page. For more information, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/articleview?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5) in Salesforce Help.
6. Click **Back** to exit Lightning App Builder.

## Customize Record Naming

Program Engagements and Service Deliveries are automatically named to reflect the associated Client.

Program Engagements follow the format `Contact Name Start Date: Program Name` and Service Deliveries follow the format `Contact Name Start Date: Service`.

To change Program Engagement and Service Delivery names to reflect non-Client recipients, see [Customize Record Naming](https://help.salesforce.com/s/articleview?id=sfdo.pmm_cust_process_builder_automation.htm&type=5).