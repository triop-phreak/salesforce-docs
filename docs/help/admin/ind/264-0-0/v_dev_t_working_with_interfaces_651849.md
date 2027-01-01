---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 350bccae2c052483c5240612b823b92579370f91a56c6a59d4ed1551fd85c993
title: Working with Interfaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_working_with_interfaces_651849.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_interfaces_651849.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e85d5406dfef8b537ee9fa44e23a272485f100612d35cf2fc3dc7812a7d8af7
description: Interfaces and implementations are interchangeable parts that implement business logic in Vlocity applications. An interface is a call out to business logic; the implementation is that business logic. An interface does not contain business logic, the implementation does. The interface asks the question and the implementation provides the answer. The interface describes what the application is supposed to do and the implementation executes the action.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Working with Interfaces

Interfaces and implementations are interchangeable parts that implement business logic in Vlocity applications. An interface is a call out to business logic; the implementation is that business logic. An interface does not contain business logic, the implementation does. The interface asks the question and the implementation provides the answer. The interface describes what the application is supposed to do and the implementation executes the action.

Using interfaces, you can redirect the standard, or default, process flow to perform specialized tasks, and then return to the process. Use interfaces to perform the following tasks:

- Enhance and extend standard processing
- Access and use data from other sources
- Enforce business rules and processes

The following are common points in the process where you can call interfaces:

- The pre-select product procedure calls availability and eligibility interfaces.
- The select product procedure calls an add item interface.
- The check compatibility or validate products procedure calls compatibility interfaces.
- The price the order procedure calls a pricing interface.

An interface requires an Apex class and an administrative task that specifies that Apex class.

- **[Interface Packages, Types, and Default Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interface_packagestypesand_default_implementations_651871.htm&release=264.0.0&type=5)**  
    Vlocity provides two packages: managed and unmanaged. The unmanaged package includes examples of interfaces, implementations, classes, and flows that provide starting points for custom business logic.
- **[Interface and Implementation Workflows](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interface_and_implementation_workflows_651902.htm&release=264.0.0&type=5)**  
    Each Vlocity process has several components, including a trigger event, interface, implementation, flow, filter, and action.
- **[The Order Process](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_the_order_process_651960.htm&release=264.0.0&type=5)**  
    A customer wants to buy a product. You use the Vlocity application to determine what you can offer that customer.
- **[Availability and Eligibility Interface Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availability_and_eligibility_interface_implementations_652003.htm&release=264.0.0&type=5)**  
    Use the Availability and Eligibility interfaces to interrupt a flow to return specific items. For example, when you create a quote, you want Vlocity to return the available and eligible offers.
- **[Pricing Logic](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricing_logic_652044.htm&release=264.0.0&type=5)**  
    A flow drives pricing. Each step in the flow follows a natural language layout. The flow includes Rule Actions and Rule Filters.
- **[Add a New Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_add_a_new_interface_652066.htm&release=264.0.0&type=5)**  
    Salesforce Industries supports many predefined interfaces and releases more interfaces with each upgrade. You can also add your own custom interfaces.
- **[Creating a Custom Context Parser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_creating_a_custom_context_parser_652097.htm&release=264.0.0&type=5)**  
    Depending on the object type, ContextInputParserInterfaceContextInputParserInterface invokes one of five interfaces to parse context information for the object. You can create custom context parsers for additional objects.