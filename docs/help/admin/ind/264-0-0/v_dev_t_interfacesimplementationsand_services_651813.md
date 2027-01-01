---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6314cc0cb160107e44d53e7c150a04e95aa01edbf6d4b826540984bff7564ce
title: Interfaces, Implementations, and Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interfacesimplementationsand_services_651813.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfacesimplementationsand_services_651813.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dceeafef067951f394ff76394ee018fa1233e5ac23286dd08cff24badcacc75d
description: Vlocity applications use interchangeable, reusable interfaces and implementations. You can customize the interfaces, replace them, or preserve your existing business logic. Vlocity offers multiple implementations for each interface. You can choose the implementation that best fits your needs or you can create your own implementation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Interfaces, Implementations, and Services

Vlocity applications use interchangeable, reusable interfaces and implementations. You can customize the interfaces, replace them, or preserve your existing business logic. Vlocity offers multiple implementations for each interface. You can choose the implementation that best fits your needs or you can create your own implementation.

An interface is a call out to business logic. The implementation is that business logic. The interface asks the question and the implementation provides the answer. For example, the pricing interface communicates with the system to ask “how much do these items cost?” The implementation responds with the appropriate business logic to price the products.

When used judiciously, you can define interfaces once and deploy them many times to consistently maintain and apply business logic.

You can write your own interface implementations using the interface signature. You can choose the provided implementation that best fits your business needs or you can create your own implementation using Apex code. You can also create a hybrid solution that uses some Vlocity implementations and some custom implementations. An interface can call external functions to resources outside of the Vlocity application. These outside calls connect to other resources and pass parameters. Then, the calls return data to Vlocity.

Each interface and implementation has a trigger point. At the trigger point, you can call out to an external system and return information from that system. The implementation creates the output and sends it back to the interface.

The Vlocity provides a set of services that encapsulate functionality you might require for your business application. This section describes these services.

- **[Callable Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_callable_implementations_651821.htm&release=264.0.0&type=5)**  
    Vlocity Apex classes and the Remote Actions of OmniScripts and Integration Procedures support the Callable interface beginning in the Summer '21 release.
- **[Working with Interfaces](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_interfaces_651849.htm&release=264.0.0&type=5)**  
    Interfaces and implementations are interchangeable parts that implement business logic in Vlocity applications. An interface is a call out to business logic; the implementation is that business logic. An interface does not contain business logic, the implementation does. The interface asks the question and the implementation provides the answer. The interface describes what the application is supposed to do and the implementation executes the action.
- **[Interfaces Reference](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfaces_reference_652256.htm&release=264.0.0&type=5)**  
    Interface descriptions include the type, signature, default implementation, methods, input parameters, output parameters, and other information.
- **[Working with Implementations](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_implementations_658020.htm&release=264.0.0&type=5)**  
    An interface interrupts a process; the implementation includes the code that the application executes during that interruption.
- **[Implementations Reference](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_implementations_reference_658161.htm&release=264.0.0&type=5)**  
    Implementations are Apex classes that implement interfaces. Implementation descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some implementation descriptions include the type, signature, methods, input parameters, and output parameters. For implementation descriptions that don't, see the interface descriptions.
- **[Working with Services](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_services_662921.htm&release=264.0.0&type=5)**  
    Services are Apex classes that implement interfaces. Service descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some service descriptions include the type, signature, methods, input parameters, and output parameters. For service descriptions that don't, see the interface descriptions.