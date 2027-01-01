---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 352269af7d9f4a5632734db8902aa311bfc14ee2091de551fdb91c26347db75c
title: Working with Implementations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_working_with_implementations_658020.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_implementations_658020.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cba83d6dc2b8e28a33bd4b74134e80aa206d814c4a2b0de37809e0cb4c8d786
description: An interface interrupts a process; the implementation includes the code that the application executes during that interruption.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Working with Implementations

An interface interrupts a process; the implementation includes the code that the application executes during that interruption.

You can build your own implementations and choose what data to incorporate to solve any problem. Implementations determine which data or metadata to use, how to use it, and the sequence in which to use it.

In implementations, an sObject can be an Opportunity item, Order item, or Quote item. The context header item is the Opportunity, Order, or Quote.

An implementation has four possible states:

- Active: The active implementation is the implementation the interface calls.
- Default: The default implementation is the implementation the interface calls when another implementation is not specified.
- Both active and default: The implementation is the active implementation and the default implementation.
- Neither active nor default: The implementation is neither the active implementation nor the default implementation.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)

Tip

Salesforce recommends that the default implementations provided in the managed package remain the defaults. When an implementation is marked as the default, but the name is not the same as the default implementation in the managed package, that default will not be executed. You cannot change a default implementation name.

An implementation can leverage third-party or legacy code. For example, you may have a legacy system that successfully implements a complex pricing structure. To use that process, you can call an interface implementation that links to and uses the existing process. You can also direct calls to any one of several different pricing systems, depending on the input. You can create a new implementation that combines customized code with calls to other products.

Before using external code, see the Salesforce document [Apex Web Services and Callouts](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_web_services.htm).

- **[Create a Customized Implementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_a_customized_implementation_658040.htm&release=264.0.0&type=5)**  
    You can create an entirely new implementation or edit an existing implementation. In the following example, the ExtendedProductValidationImplementation implements the ProductValidationInterface.
- **[Explore Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_explore_implementations_658048.htm&release=264.0.0&type=5)**  
    The unmanaged package code provides sample starting points for custom business logic.
- **[Managed and Unmanaged Apex Classes](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_managed_and_unmanaged_apex_classes_658073.htm&release=264.0.0&type=5)**  
    You can edit code in an unmanaged Apex class, but you can't edit code in a managed Apex class.
- **[Setting an Implementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_setting_an_implementation_658086.htm&release=264.0.0&type=5)**  
    Your Vlocity package comes set with the default implementations. You can change an interface implementation setting to another provided implementation or to an implementation that you create. You only need to set the implementation once.
- **[Adding a New Interface Implementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_adding_a_new_interface_implementation_658122.htm&release=264.0.0&type=5)**  
    After you have created a new implementation and associated Apex class, you can add that implementation to the appropriate interface.