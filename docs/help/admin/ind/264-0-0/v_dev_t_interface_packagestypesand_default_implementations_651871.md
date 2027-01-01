---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d01bfbb8d620cbd2953b721dfd46bce26a1d15e0edbcea7560b099d306a040b
title: Interface Packages, Types, and Default Implementations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interface_packagestypesand_default_implementations_651871.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interface_packagestypesand_default_implementations_651871.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2001b9c31fe1d43b5ae988cd1af074d79575877d8f34bf70e771be3cb017992c
description: "Vlocity provides two packages: managed and unmanaged. The unmanaged package includes examples of interfaces, implementations, classes, and flows that provide starting points for custom business logic."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Interface Packages, Types, and Default Implementations

Vlocity provides two packages: managed and unmanaged. The unmanaged package includes examples of interfaces, implementations, classes, and flows that provide starting points for custom business logic.

Custom business logic includes the following:

- DefaultAvailabilityOpenImplementation
- CPQ Submit Flow
- Pricing Rules Flow
- Validation Rules Flow

Interface types include: loosely-typed (open), strongly-typed, and hook.

Strongly-typed interfaces have specific signatures that must be precisely matched by the corresponding implementation.

Hook interfaces provide hooks to implementation methods for pre- and post-handling. Hook interfaces work only with open interface implementations. To compose the correct name for a hook interface, use the name of the implementation minus its namespace, and append HookInterface to the name. The maximum length for a hook interface name is 36 characters.

For example, to intercept the CpqAppHandler class methods, create a hook interface named CpqAppHandlerHookInterface and associate its implementation with the VlocityOpenInterface implementation class.

Some default interfaces and implementations are nonoperative (also known as _no-ops_). No-op interfaces and implementations receive input and return the same input as output without modification. Vlocity provides a variety of interface implementations that support Eligibility, Availability, and Compatibility Rules. The default implementations allow Vlocity Cart to run, but they don’t invoke any rules. You must activate different implementations to apply rules.