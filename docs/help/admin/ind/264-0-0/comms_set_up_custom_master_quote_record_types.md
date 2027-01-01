---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2131078aaa7c556a467186b642bb9fb7f420518b80bcd90ab8adc2badec34c6
title: Set up Custom Master Quote Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_custom_master_quote_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_custom_master_quote_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe4a10eb01d9d641ac2254e23b2af4dc8d26b826f3b0d46e872a85fe33aece58
description: In the Energy & Utility market, the C&I space has a large diverse customer base. These customers can be differentiated based on the utility service provided such as electricity, gas, or both. The multisite framework lets you generate master quotes and the subsequent master orders based on the type of customers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set up Custom Master Quote Record Types

In the Energy & Utility market, the C&I space has a large diverse customer base. These customers can be differentiated based on the utility service provided such as electricity, gas, or both. The multisite framework lets you generate master quotes and the subsequent master orders based on the type of customers.

You can define your own record types and associate custom page layouts and fields based on your business needs. For example, you can create record types to differentiate the electricity and gas quotes, and have different page layouts for each of these quotes based on the record type.

The multisite framework picks up the configured record types and displays them to the user to choose from during the master quote generation process.

To configure master quote record types for use in the multisite framework:

1. Make sure you have the record types configured for the Quote and Order object. To learn more about how to create record types, see [Tailor Business Processes to Different Users Using Record Types](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&type=5&language=en_US).
2. In the AppLauncher, select **Vlocity CMT Administration**.
3. Select **CPQ Configuration Setup**.
4. In the Find box, search masterquote, and click the Edit icon next to **MultiServiceMasterQuoteRecordTypes**.
    
    If you don’t see **MultiServiceMasterQuoteRecordTypes** configured in the setup, go to the bottom of the page, and click **Add**. Enter MultiServiceMasterQuoteRecordTypes in the **Name** field.
5. In the **Setup Value**, add the name of the Record Type Label you’ve configured in step 1 for the Quote object. Click **Save**.
6. In the Find box, search masterorder, and click the **Edit** icon next to **MultiServiceMasterOrderRecordTypes**.
    
    If you don’t see **MultiServiceMasterOrderRecordTypes**configured in the setup, go to the bottom of the page, and click **Add**. Enter MultiServiceMasterOrderRecordTypes in the **Name** field.
7. In the **Setup Value**, add the Record Type Label of the record types you’ve configured in step 1 for the Order object. Click **Save**.
    
    ![Figure is described in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2021_06_23_at_11_35_34_am.png)
8. Enable the record type selection dropdown during the multi-site quote generation process.
    1. In the AppLauncher, select **OmniStudio Templates**.
    2. In the Find box, search master-cart.
    3. Expand **multiservice-select-master-cart** and select the latest version.
    4. On the HTML tab, uncomment the following code:
        
        ![Uncomment the code that begins with: <label class="slds-form-element\_\_label slds-m-around-small" ...](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2021_06_23_at_11_43_46_am.png)
    5. On the JS tab, uncomment the following code:
        
        ![Uncomment the code that beings with: $scope.recordTypePicklist ...](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2021_06_23_at_11_47_10_am.png)
    6. Click **Save** and close the template.
9. Optionally, enable the generated master Order record type to match the master Quote record type.
    
    By default in **Create & Submit Order**, the Master-Quote is mapped to the order with record type Master-Order. You can optionally change this behavior to map the master quote to a matching order record type with a similar name pattern.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The Record Type Label for Quote and Order created in step 1, must match the naming pattern <ServiceName\><objectType\>. For example, for the Electricity service, the record labels can be named as ElectricityQuote and ElectricityOrder. The Multi-Site framework matches the pattern in the record type names for Quote and Order to find the parent record type.
    
    - In the AppLauncher, select **Omnistudio Integration Procedures**.
    - In the Find box, search startcheckout.
    - Expand **MultiService/StartCheckoutQuote**, and select the latest version.
    - Click **Create Version**.
    - Select **CreateParents** remote action.
    - Under ADDITIONAL INPUT/OUTPUT/FAILURE RESPONSE, set the value of **matchParentOrderRecordType** to true.
    - In the Procedure Configuration, click **Save**.
    - Click **Activate Version**.