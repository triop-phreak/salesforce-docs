---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eee8391c6f029b8fd755daab23bce4d51d278bb718c2be933cd60e93e2a5a9b
title: Vlocity Platform APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_vlocity_platform_apis_663903.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocity_platform_apis_663903.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 495ac74b996bb1070d68465de05cb1ab89dc700fd77caeeea113e6c30e85c37d
description: Client applications use Platform APIs to access other data and functionality from Vlocity Industry Cloud applications. They provide programmatic access to customer data, such as profile attributes and customer stories, campaign data for call lists and associated members and documents, as well as access to system extensions such as the Vlocity Action framework.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Platform APIs

Client applications use Platform APIs to access other data and functionality from Vlocity Industry Cloud applications. They provide programmatic access to customer data, such as profile attributes and customer stories, campaign data for call lists and associated members and documents, as well as access to system extensions such as the Vlocity Action framework.

- **[Action API](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_action_api_663906.htm&release=264.0.0&type=5)**  
    Return a list of actions of type `VlocityAction__c`.
- **[Calculation Procedure](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculation_procedure_664028.htm&release=264.0.0&type=5)**  
    The Calculation Procedure API is an end point to get the calculation procedure result based on one set of data.
- **[Attribute Objects APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_attribute_objects_apis_664135.htm&release=264.0.0&type=5)**  
    The Attribute Objects APIs control attributes and attribute categories. Attributes, formerly known as segments, describe objects.
- **[Campaign APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_campaign_apis_664528.htm&release=264.0.0&type=5)**  
    Vlocity Relationship Manager enables sales advisors to create a call list campaign from customer contacts that Vlocity IQ has identified as potentially interested in a `[document]`. The Campaign APIs enable you to create and interact with these campaigns. POSTing to the `/campaign` resource streamlines creating the call list campaigns, with interested contacts and relevant documents attached in one API call. PUT updates the campaign status and members. GET accesses one or more campaigns that the current user has created from a given document.
- **[Integration Procedure APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_integration_procedure_apis_665390.htm&release=264.0.0&type=5)**  
    Call the specified Integration Procedure. You can call an Integration Procedure using GET or POST. For a POST call, the POST body is sent to the Integration Procedure as the input, and HTTP headers are sent in the "options" JSON node.
- **[DataPacks APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_datapacks_apis_665462.htm&release=264.0.0&type=5)**  
    The Vlocity DataPack APIs are not meant for general use.
- **[Organization API](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_organization_api_665468.htm&release=264.0.0&type=5)**  
    Returns the current organization information.
- **[Customer Stories and Story Quick Actions APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_customer_stories_and_story_quick_actions_apis_665508.htm&release=264.0.0&type=5)**  
    A story is a timeline of anything Salesforce logs for each customer or account. For a specified parent object, stories show the child objects in chronological order on one page. The Stories APIs get that information to display. Without these APIs, you would have to run multiple queries to get all of the child objects.
- **[Omnistudio Data Mapper APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocity_dataraptor_apis_666121.htm&release=264.0.0&type=5)**  
    A Data Mapper is a flexible, yet powerful data loading and extraction engine that greatly simplifies importing and exporting relational data. With Data Mappers, you can map denormalized data exported from legacy and product-centric systems into Salesforce's customer-centric relational schema. You can map fields from interface objects to standard and custom objects, including defining foreign key relationships. Data Mappers support lookup mappings, which map data in existing objects to new fields, as well as linked mappings, which map data created in previous mapping steps to new fields. Data Mappers can also use a preprocessor Apex class to manipulate data before mapping. Detailed error logging is available to assist administrators in resolving import issues.