---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ba89d560cf9f6e6b6ae6c9ca29e41e4a9db1f6b53daf5f01f72dc3aaeb741bb
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF651/TMF651use-cases.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF651use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 831f91615cb82fc0b9d2cc74215519494e52e6ec55f1d85f65678228dd725d03
products:
  - Communications
---
# Overview

- The TMF651 API provides a standardized mechanism for managing agreements, especially in the context of partnerships between partners.
- The TMF651 API allows the following operations.
  - Creating, updating, and querying of agreement instances.
  - Creating, updating, and querying of agreement specifications, that act as templates for agreement instances.
  
- Using TMF651 API for agreement specification you can perform the following operations.
  - Retrieve the list of agreement specifications from the system
  - Get the agreement specification details
  - Create an agreement specification
  - Update an existing agreement specification
  - Delete an existing agreement specification
- Using TMF651 API for agreements you can perform the following operations.
  - Retrieve the list of agreement instances from the system
  - Get the agreement instance details
  - Create an agreement instance
  - Update an existing agreement instance
  - Delete an existing agreement instance

In general, we can consider the following use cases listed based on the operation you want to perform.

- [Use Cases for Agreement Specification](https://developer.salesforce.com/docs/industries/communications/TMF651/use-cases-for-agreement-specification.md)
- [Use Cases for Agreement](https://developer.salesforce.com/docs/industries/communications/TMF651/use-cases-for-agreement.md)

**important:** Starting from the Winter ’27 release, only the Direct Access option will be supported. The MuleSoft gateway option will be deprecated, and customers must update their integrations to use the Connect/Apex REST endpoints for continued access to the inbound APIs.

## Assumptions

It is assumed that you have completed the following.

- [Enabling Access to Industry APIs](https://help.salesforce.com/s/articleView?id=sf.access_industry_api.htm&type=5)
- Ensuring that the required licenses and data packs are installed. For more information.

## Sequence of Operations

Following block diagram provides a sequence of operations involved.
![Sequence](https://developer.salesforce.com/media/620_sequence.png "Sequence of Operations")

**NOTE:**

- For mandatory fields and resource mappings, refer [TMF651 Resource Mappings](https://developer.salesforce.com/docs/industries/communications/Resource_mappings/tmf651_resource_mapping.md).
