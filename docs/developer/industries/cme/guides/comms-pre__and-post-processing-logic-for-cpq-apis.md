---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8db1b2ffcac26c6631d1beb5a5cad21e063963ea74ef351243186264c5280ea
title: Pre- and Post-Processing Logic for CPQ APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-pre__and-post-processing-logic-for-cpq-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-pre__and-post-processing-logic-for-cpq-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9839344cb465c8f837f9b5160221a537aa8c0e94c983d86acb230040c88a5443
products:
  - Industry Solutions
---
# Pre- and Post-Processing Logic for CPQ APIs

Each of the CPQ APIs provide an option to write custom pre- and post-processing logic (hooks) to implement custom logic. Pre-hook logic is executed before the API is executed, while post-hook logic executes after the API executes.

Follow these steps to implement pre- and post-hook logic for CPQ APIs:

1.  Write the custom class to implement the pre and post hook.

    Below is a sample.

    ```nolang
    global with sharing class CPQCustomHookImplementation implements vlocity_cmt.VlocityOpenInterface{

    global Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
        if( methodName.equalsIgnoreCase('getCartsItems.PreInvoke')) {
             getCartsItems_PreInvoke(methodName, input, output,options);
             return true;
        }
        if( methodName.equalsIgnoreCase('getCartsItems.PostInvoke')) {
             getCartsItems_PostInvoke(methodName, input, output,options);
             return true;
        }
        return false;
     }

     private void getCartsItems_PreInvoke(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
       //This method gets called before getCartsItems
     }

    private void getCartsItems_PostInvoke(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
       //This method gets called after getCartsItems
    }
    ```

2.  Create the Interface Implementation.

    ```nolang
    Interface Name = CpqAppHandlerHookInterface, Implementation = CPQCustomHookImplementation
    ```

    When invoking a CPQ API using a VIP, you must also create a custom setting with the same data as the interface implementation. The custom setting name should be the name of the interface implementation and the class should be the class name used in interface implementation.

    For information about creating an interface implementation, see:

    [Interface Packages, Types, and Default Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interface_packagestypesand_default_implementations_651871.htm)

    [Working with Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_implementations_658020.htm)

    [Add a New Interface Implementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_adding_a_new_interface_implementation_658122.htm)

    For information about custom settings, see [Vlocity Triggers](https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_triggers_28627.htm).

3.  Make the interface implementation active. For information, see [Working with Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_implementations_658020.htm).
