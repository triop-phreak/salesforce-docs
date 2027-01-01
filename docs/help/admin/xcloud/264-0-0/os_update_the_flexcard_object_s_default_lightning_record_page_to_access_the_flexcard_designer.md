---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d8661b9d57403af8ec680d55dd945d9a3ac4316c9db73756a678da4896e809e
title: Update the Flexcard Object's Default Lightning Record Page to Access the Flexcard Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd9b16e460e4678e57af7861956a184858e399b8d0c29e248a7871cbfa4823f
description: For the managed package runtime, if you click on a Flexcard in the Omnistudio Flexcards home tab, and see a record detail page instead of the Flexcard Designer, update your org's default Lightning record page for the Vlocity Card object. Set the org's default Lightning record page to Vlocity Card Designer.
products:
  - Omnistudio
release: "264"
---
# Update the Flexcard Object's Default Lightning Record Page to Access the Flexcard Designer (Managed Package)

For the managed package runtime, if you click on a Flexcard in the Omnistudio Flexcards home tab, and see a record detail page instead of the Flexcard Designer, update your org's default Lightning record page for the `Vlocity Card` object. Set the org's default Lightning record page to **Vlocity Card Designer**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When you click on the link to a Flexcard called EmployerApplication on the Flexcards home tab, it displays the record detail page, such as the one in the following image, instead of the Flexcard Designer.

![Card object's org default Lightning record page not set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_object_record_page_not_set.png)

## Solution

1. In your org, go to Setup, then **Object Manager**.
2. In Quick Find, enter Omni UI Card, then click the **Omni UI Card** label.
3. Click **Lightning Record Pages**.
4. Confirm that **Vlocity Card Designer** is the Org Default. If not, follow these steps:
    
    1. Click **Vlocity Card Designer**.
    2. Click **View** to open the Lightning App Builder.
    3. Click **Activation**. See [Activate Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US).
    4. Click **Assign as Org Default**.
    5. Select the form factors, click **Next**, and click **Save**.
5. If you do not see the **Vlocity Card Designer** in the list of Lightning Record Pages, follow these steps:
    
    1. In the Omnistudio Flexcards home tab, click a Flexcard, and select a version to open the Omni UI Card record page.
        
        ![FlexCard/FlexCard Designer view when org default lightning record page is not set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omni_ui_card_record_page.png)
    2. Under Setup menu, select **Edit Page** to open the record page in the Lightning App Builder.
    3. Delete all components on the Lightning record page.
    4. In the **Components** panel search field, enter cardDesignerHeader. Select the **cardDesignerHeader** custom component and drag it to the top of the record page.
    5. In the **Components** panel search field, enter cardPreview. Select the **cardPreview** custom component and drag it to the middle of the page.
    6. In the **Components** panel search field, enter rightSidebar. Select the **rightSidebar** custom component and drag it to the right sidebar position on the record page.
    7. In the **Components** panel search field, enter cardDesignerCommon. Select the **cardDesignerCommon** custom component and drag it below the rightSidebar component in the right panel.
    8. Your Lighting record page should look similar to this image:
        
        ![Updated org default FlexCard Designer/FlexCard Lighting record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/update_omni_ui_card_designer_page.png)
    9. Click **Save**.
    10. Click **Activation**, and click **Assign as Org Default**.
    11. Click **Next**, and click **Save**.
    12. Go back to Setup > Object Manager > Omni UI Card > Lighting Record Pages. You should see **Omni UI Card Record Page** listed as your org's default page to view a Flexcard in the Flexcard Designer.
        
        ![Vlocity Card Designer record page not listed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/no_vlocity_card_designer_record_page.png)
        
        ![Record page listed and set as org default to view FlexCard in FlexCard Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/yes_flexcard_designer_record_page.png)
6. To confirm that you can view a Flexcard in the Flexcard Designer, go to the Omnistudio Flexcards home tab, and select a Flexcard to open. You should see the Flexcard Designer like in this image:
    
    ![A view of FlexCard in FlexCard Designer when Lightning record page is set properly](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omnistudio_flexcard_designer_view.png)