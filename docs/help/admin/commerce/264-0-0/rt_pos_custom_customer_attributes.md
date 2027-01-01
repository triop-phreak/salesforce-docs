---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d728829d5745ac8ff86751f2795e16422aaf83415a3fc0e899e7c976f8acbed9
title: Set Up Custom Customer Attributes for POS Profiles and Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_custom_customer_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_custom_customer_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7f1f9b17655197d36d436eefe28799881591c8ece5e2de55932a7356ed37638
description: Map custom string, decimal, and boolean fields from your CRM or ERP system to Point of Sale. Add PS tags to your layouts, and the app replaces each tag with the customer’s value on profiles, edit forms, and receipts.
products:
  - Commerce
release: "264"
---
# Set Up Custom Customer Attributes for POS Profiles and Receipts

Map custom string, decimal, and boolean fields from your CRM or ERP system to Point of Sale. Add PS tags to your layouts, and the app replaces each tag with the customer’s value on profiles, edit forms, and receipts.

- Use Modern POS app build 12.7.1 or later.
- Set up your CRM or ERP integration in CMS.
    - For SCAPI ERP, see [Configure SCAPI ERP Integration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5 "Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.").
    - For NetSuite ERP, complete [NetSuite Integration Guide](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite_guide.htm&release=264.0.0&type=5 "Integrate your Point of Sale brand with NetSuite, streamlining data and workflows across platforms. Configuring both NetSuite and your content management system (CMS) ensures a seamless connection. This integration helps to maintain consistent branding and product information, and enables efficient order and inventory management. With connected systems, you reduce manual data entry and improve overall operational efficiency."), and then see [Integrate NetSuite ERP in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&release=264.0.0&type=5 "Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS.").
    - For Salesforce Service Cloud CRM, see [Set Up Point of Sale Connector for Salesforce Core CRM Connector](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_sfsc_connector.htm&release=264.0.0&type=5 "Use REST APIs to integrate POS with the Salesforce Core CRM Connector for clienteling purposes. Create a Salesforce Connected App in Salesforce for Point of Sale to access the requisite APIs. The primary objects of interaction are Accounts and Notes. POS provides capabilities like search, create, and update for customer accounts that are maintained in Salesforce Core CRM.").

1. In CMS, go to **Integrations | CRM Configuration** or **Integrations | ERP Configuration**, and click the pencil icon for your integration.
2. For a CRM configuration, click the **Field Mappings** tab. For an ERP configuration, scroll to the **Custom Fields** section.
3. Map the custom fields. How you map them depends on your integration.
    
    - **Salesforce Service Cloud**: From the **PS Field** dropdown, select a custom string, decimal, or boolean field, such as `profile.customDecimal0`. Then, in **SF Field**, enter the target field in Salesforce. For example, map a custom decimal field to the `AnnualRevenue` field.
    - **NetSuite**: From the **POS field** dropdown, select a custom field, such as **Customer Custom Boolean 0**. Then, in **ERP field**, enter the name of the matching NetSuite custom field.
    - **SCAPI**: From the **POS field** dropdown, select a custom field, such as **Customer Custom Boolean 0**. Then, in **ERP field**, enter the name of the matching B2C Commerce custom attribute.
    
    ![Custom customer fields mapped to Salesforce fields on the Field Mappings tab of a CRM configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_custom_attributes_service_cloud_mapping.png) ![A custom customer boolean field mapped to a NetSuite field in the Custom Fields section of an ERP configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_custom_attributes_netsuite_mapping.png)
4. For Salesforce Service Cloud, in **Apply To**, select the operations for each mapped field.
    
    - **Create**: The app writes new values when you create a customer profile.
    - **Update**: The app pushes edited values to Salesforce.
    - **Get**: The app retrieves existing values from Salesforce and shows them in the app.
5. Save your changes.
6. In the CMS layout manager, open the Customer Profile layout, the Edit Form layout, or a print or email receipt layout.
7. Add a label for each custom attribute that you want to show, such as Custom Boolean 0.
    
    The label can be any text that fits your use case.
8. Select the PS tag button, and then select the tag that matches the attribute.
    
    The PS tag catalog lists the available tags for booleans, decimals, and strings. Add tags only for attributes that your integration maps. ![The PS Tags catalog listing custom customer boolean, decimal, and string tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_custom_attributes_ps_tag_catalog.png)
9. Insert the PS tag into the layout field.
10. In the Edit Form layout, open the field settings for each custom attribute.
    
    ![Field settings for a custom decimal attribute in an Edit Form layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_custom_attributes_edit_form_field.png)
    
    1. For **Input Type**, select the type that matches the data.
        
        For example, select **Decimal** for decimal fields to block invalid entries.
    2. For **Field**, enter the field’s JSON object key in dot notation, such as `profile.customDecimal0`.
        
        The correct address makes sure that edits persist when users save the profile.
11. Test your setup in the POS app.
    1. Create a customer, enter values in the custom attribute fields, and then save or sign up the customer.
    2. Open **View Profile**, and confirm that the values appear. Then edit the profile, and confirm that your updates save.
    3. Place a test order for the customer, and confirm that the printed or emailed receipt shows the custom attributes.
        
        ![Custom customer attribute values on a printed receipt](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_custom_attributes_receipt.png)

#### See Also

- [Set Up a New Customer Sign Up Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_sign_up.htm&release=264.0.0&type=5 "Point of Sale enables businesses to boost customer engagement and loyalty by setting up a new customer sign-up layout. Customers can easily create accounts, subscribe to newsletters, and join rewards programs, enhancing their overall experience and driving long-term retention.")
- [Cell Configuration in Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_cell_config.htm&release=264.0.0&type=5 "Learn about the different ways that cells can be configured in Point of Sale layouts with content and interactive behavior.")