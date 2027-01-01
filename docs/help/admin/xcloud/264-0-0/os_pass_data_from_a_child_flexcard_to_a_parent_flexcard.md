---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fb3fcdc841a6067568d8f3d49afa841494211004490d21b4674b7f860b6767f
title: Pass Data From a Child Flexcard to a Parent Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_data_from_a_child_flexcard_to_a_parent_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_a_child_flexcard_to_a_parent_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb3b5d50153203cc32a0ce45784e5f0ce6811807ee175d1efc065db169e352f6
description: For the managed package runtime, after embedding a child Flexcard inside another Flexcard, you can pass data from the child to its parent. Pass the data to the parent as input parameters from a Custom Event action on the child. Use an event listener to listen for the event and execute a Set Values action to update data fields on the parent.
products:
  - Omnistudio
release: "264"
---
# Pass Data From a Child Flexcard to a Parent Flexcard (Managed Package)

For the managed package runtime, after embedding a child Flexcard inside another Flexcard, you can pass data from the child to its parent. Pass the data to the parent as input parameters from a Custom Event action on the child. Use an event listener to listen for the event and execute a Set Values action to update data fields on the parent.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a child Flexcard or open one from the Flexcards home tab. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
2. To add a custom event to the child Flexcard, perform the following tasks:
    
    1. Drag an action element onto the canvas.
    2. Select Event as the **Action Type** and Custom as the **Event Type**.
    3. In **Event Name**, enter a name for the event, such as updatecity.
    4. To configure the data to pass to the child, click **\+ Add New** in the **Input Parameters** section.
    5. In **Key**, enter a name to call from the parent, such as cityname.
    6. In **Value**, enter the value to pass, such as **New York**. Or enter a merge field from the child's data source, such as {City}.
3. Activate the child Flexcard.
4. Create the parent Flexcard or open one from the Flexcards home tab. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
5. Drag a Flexcard element from the Build panel onto the canvas.
6. Click into the **Flexcard Name** field and select the child Flexcard created in step 1.
7. To create the event listener that listens for the custom event on your child Flexcard, in the Setup panel, click **\+ Add New** in the **Event Listener** section and perform the following tasks:
    
    1. Select Custom Event as the **Event Type**.
    2. In **Event Name**, enter the name of the event created in the child Flexcard, such as updatecity.
    3. To create the action that updates data fields with the data coming from the child, in the Actions section, select Card as the **Action Type** and Set Values as **Type**.
    4. Click **\+ Add New** in the **Set Values** section.
    5. Click into **Key**, and from the list of options, select the data field to update.
    6. In **Value**, use the `action.param` [context variable](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.") as a merge field to enter the name of the input parameter passed from the child Flexcard. For example, if the **Key** from the input parameter is cityname, enter {action.cityname}.
8. To preview and test, click Preview. Click the action in the child Flexcard to update a data field in the parent.