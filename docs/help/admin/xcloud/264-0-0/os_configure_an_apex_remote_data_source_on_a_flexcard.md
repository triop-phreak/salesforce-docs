---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78e31486bef15be5a43f56354b04ced968a8a5688c176e6eec3a884108853421
title: Configure an Apex Remote Data Source on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_an_apex_remote_data_source_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_apex_remote_data_source_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb02c9e9cf882e86180f21d3bcbd782c27ccffa3c3f7d7eca0cdefec0272349e
description: For the managed package runtime, configure a data source to invoke an Apex Class and method that fetches data to populate a Flexcard. Apex remote data sources can run asynchronously through Apex, which increases the CPU time but ensures that long-running transactions aren’t timed-out.
products:
  - Omnistudio
release: "264"
---
# Configure an Apex Remote Data Source on a Flexcard (Managed Package)

For the managed package runtime, configure a data source to invoke an Apex Class and method that fetches data to populate a Flexcard. Apex remote data sources can run asynchronously through Apex, which increases the CPU time but ensures that long-running transactions aren’t timed-out.

Before You Begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note For optimal flexibility and easier implementation, use an Integration Procedure as a data source to execute multiple actions in a single server call.

1. Know the Apex remote class and method you need to invoke before you can configure a remote data source. Managed packages can include Apex remote classes and methods. Too see existing Apex classes, from Setup, in the Quick Find box, enter Apex, and then select **Apex Classes**.
2. Beginning with Vlocity Health and Insurance Spring '21, add an Apex class permissions checker to ensure only authorized users can access [VlocityOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocityopeninterface_657706.htm&language=en_US) classes (APIs) from a remote action on a card. See [Add an Apex Class Permissions Checker (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_apex_class_permissions_checker_1.htm&release=264.0.0&type=5 "For the managed package runtime, enable specific access to the VlocityOpenInterface Apex class used by remote action APIs for each user or profile, permission set, or permission set group. Use the Apex class check setting to enable users with permission sets or permission set groups to call allowlisted Apex classes remotely. Configure an Apex class permissions checker to ensure that users require explicit access to the Apex class that administers the remote action called from an Omniscript, Integration Procedure, Flexcard, Classic Card, or REST API.").

1. To configure the data source when creating a Flexcard, navigate to the **Select Data Source Type** step, select **Apex Remote**, and click **Next**.
2. To configure the data source from the SetUp Panel in the Flexcard Designer, click **Setup**, and select **Apex Remote** from the **Data Source Type** dropdown.
3. Enter the name of the remote class in the **Remote Class** field.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    The Apex Class must implement the Vlocity Open Interface otherwise an error message displays.
4. Enter the name of the remote method in the **Remote Method** field.
    
    For example, you can access the remote Apex method getStories from the remote Apex class StoryListHandler.
5. (Optional) To pass a variable from the Flexcard to the remote class method, click **\+ Add New** next to **Input Map** and perform the following tasks:
    
    1. In the Key field, enter the variable to pass. For example, pass the ContextId AccountId.
    2. In the Value field, enter the value of the variable. For example, enter a merge field, such as {recordId} or a static value, such as the alpha-numeric Account Id found in the URL of an Account record page.
6. (Optional) To send additional key/value pairs to the **Input Map** passed to the remote method, click **+Add New** next to **Options Map**. Enter a key in the first field, and its value in the second field. The value supports merge field syntax such as {Name}.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    By default the `NS.IntegrationProcedureService` continuation object is set for you to use asynchronous callouts to make long-running requests from a Visualforce page to an external Web service and process responses in callback methods. `NS` represents your org's Namespace, such as `vlocity_ins` or `vlocity_cmt`, as in `vlocity_ins.IntegrationProcedureService`.
7. (Optional) To run asynchronously through Apex, select **Is Asynchronous**.
8. (Optional) To specify the polling interval to check the response status, enter the time in milliseconds in the **Poll Interval** field.
9. (Optional) Configure other options common among all data sources.
10. Test data source settings, add test variables that the query can use to return live data.

What’s next: Add elements to the Flexcard. See [Add Elements to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add data fields, states, actions, and other elements to your Flexcard. Style an element and configure its properties in the Flexcard Designer.").