---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40f66644a5c013aca01cc61633e90f6e9e37446fa87efc343871a4a0b792f6a4
title: Display Records Side-By-Side on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_display_records_side_by_side_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_display_records_side_by_side_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d201c69a596e1cdb73a26da6cd45f26c87034f9e3d06a4e0a0f368e816d94cb
description: For the managed package runtime, display records side-by-side instead of stacked on top of each other by embedding a child Flexcard and adjusting the widths of its states. By default, records display one on top of the other regardless of the widths of individual elements in the Flexcard.
products:
  - Omnistudio
release: "264"
---
# Display Records Side-By-Side on a Flexcard (Managed Package)

For the managed package runtime, display records side-by-side instead of stacked on top of each other by embedding a child Flexcard and adjusting the widths of its states. By default, records display one on top of the other regardless of the widths of individual elements in the Flexcard.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To display records next to each other, embed a Child Flexcard whose width is at most 6 columns (50%) wide. See [Adjust the Width of an Element on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adjust_the_width_of_an_element_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, after dragging an element from the Build panel into a state, adjust its width along a 12-column horizontal grid. The width of an element is 1 to 12 parts of a 12 column grid. For example, a field element that is 6 columns wide takes up 50% of the available horizontal space.").

1. To create and configure the child Flexcard, perform the following tasks:
    
    1. In the Flexcards home tab, click on a child Flexcard to open the Designer. Or, create a child Flexcard and add all the elements you want to display on each state. See [Embed Flexcard Inside Another Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.")
    2. Click a state, and click **Style** to open the Style panel.
    3. From the **Dimensions** section, under **Default**, use the slider to adjust the width of the state to at most 6.
        
        For example, to display two records next to each other, select 6. To display 3 records next to each other, select 4. To display 4 records next to each other, select 3.
        
        ![Child FlexCard set width](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/child_card_width_6.png)
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
        
        Tip
        
        Consider enabling responsiveness so that when your Flexcard is viewed on mobile devices, your content looks good. For example, make the records full width when on mobile devices, but 6 columns wide on tablets, and 3 columns wide on desktops. See [Create Responsive Elements on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_responsive_elements_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, enable an element's width to change when the viewport updates. For example, make the widths of the fields for First Name and Last Name of a Contact take the full width of the page on smaller devices, but shrink to 50% on larger devices such as laptops and desktops.").
    4. Repeat steps 2 and 3 for each state on your child Flexcard.
    5. Click **Activate**.
2. To embed the child Flexcard inside a Flexcard, perform the following tasks:
    
    1. Open an existing Flexcard from the Flexcards home tab. Or, create a new parent Flexcard. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
    2. From the Build panel, drag a **Flexcard** element into an active state.
    3. Click into **Card Name** and select the name of the child Flexcard you created in the previous steps.
        
        ![Parent ­FlexCard ­with ­Child ­Side ­by ­Side ­Records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/parent_flexcard_with_child_side_by_side_records.png)
    4. If your parent data doesn't need to be looped over, click **Setup**, and deselect **Repeat Records**. Only one record is displayed in the parent Flexcard. See [Disable Record Looping on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_record_looping_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, to display data that doesn't need repeating in a Chart or Datatable, disable the Repeat Records feature. For example, disable the feature to display a Chart element that displays data from multiple Accounts or a Datatable element that lists Account Cases.").
        
        Deselect **Repeat Records** only to make a Chart or Datatable display one record. For all other elements, **Repeat Records** is required for displaying even one record.
    5. Click **Preview** to see your records displayed next to each other.
        
        ![Parent FlexCard with Child Side by Side Records Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/parent_flexcard_with_child_side_by_side_records_preview.png)
    6. Click **Activate**.

What’s next: Configure Publish Options to define metadata values and add a custom component SVG icon for your generated LWC.