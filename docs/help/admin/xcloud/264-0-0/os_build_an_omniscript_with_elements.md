---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938e8095e24eccc66e72dde4690541dc487a1b27b68b11422454050c99e1cbf9
title: Build an Omniscript with Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_an_omniscript_with_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_an_omniscript_with_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a323cb46e228321bb119ca57395d95a5c1b708064d67393a1e032f35207e5fe6
description: "For guided workflows, Omniscripts use basic tasks: Get, save, modify, and display data from Salesforce objects and other data sources. They can also allow users to add, change, or remove data and can take actions, such as getting a DocuSign signature, sending an email, or opening a web page."
products:
  - Omnistudio
release: "264"
---
# Build an Omniscript with Elements

For guided workflows, Omniscripts use basic tasks: Get, save, modify, and display data from Salesforce objects and other data sources. They can also allow users to add, change, or remove data and can take actions, such as getting a DocuSign signature, sending an email, or opening a web page.

You can add some elements to the Omniscript canvas, as shown in this diagram. Action, Step, Omniscript, and Action Block elements can go directly into an Omniscript. To add any other element, you must first add a Step or Action Block element. For an Action Block, you can add only four action elements. Some actions can’t be added to action blocks: DocuSign Signature, Navigate, PDF, Set Errors, and Set Values. With a Step, you can add any element except an Omniscript.

![Diagram of an Omniscript's structure with actions, action blocks, steps, and other Omniscripts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omniscript_basic_structure.png)

This Omniscript example guides users to update the primary contact for an account. It uses elements for all the basic tasks and shows where the elements are added. First, an Integration Procedure element pulls the data from an Integration Procedure that uses a Data Mapper Extract to retrieve data from the Account object.

![Diagram of an example Omniscript to update the Account object with elements to call Integration Procedures to get and write data and to get user input](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omniscript_acct_update_example.png)

In the first step, read-only text elements show the name, email, and phone number of the current main contact. This information comes from the Integration Procedure element. Then, users select from a radio list to add or update the primary contact. In the second step, users enter or change the contact information. After a user clicks next, an action element sets the values from the user input to JSON. Then, an Integration Procedure element with a Data Mapper Post saves the updated contact data to the Account object. Finally, a Navigate element opens the Account record page so the user can see the applied changes.

- **[Load Data into Omniscript Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_load_data_into_omniscript_elements_21907.htm&release=264.0.0&type=5)**  
    You’ll likely need to pull data into an Omniscript to prefill elements, create selectable options, dynamically display elements, or test your Omniscript. You can use data from Salesforce objects or external and internal sources. Omniscripts use several ways to get this data: Omnistudio Data Mappers, Integration Procedures, REST APIs, or Apex. Users can also add or change data in an Omniscript.
- **[Use and Modify Data in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_modify_data.htm&release=264.0.0&type=5)**  
    After an Omniscript retrieves data, it can then work with and transform, rename, or convert the data. You can use a Data Mapper Transform element, an Integration Procedure element, or a formula element. For example, if you have user input and data from an external source, you might need to combine data, remove duplicates, and put the data into a consistent format.
- **[Create and Update Data from Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_and_update_data_from_omniscripts_23157.htm&release=264.0.0&type=5)**  
    After you’ve gotten new or changed data from other sources or users, you’ll likely need to update records in Salesforce or other data sources. As with getting data, Omniscripts can create or update records with various methods: Omnistudio Data Mappers, REST APIs, or Apex. You can also write data to a fillable PDF.
- **[Take Actions with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_take_actions_with_omniscripts.htm&release=264.0.0&type=5)**  
    Besides getting, modifying, and writing data, Omniscripts can take other types of actions. Omniscripts can send messages to users or systems. Users can also provide input to the Omniscript or go to another page or site from an Omniscript. Users can also use DocuSign to sign documents electronically. You can automate decisions in Omniscripts with the Business Rules Engine. You can also extend Omniscript elements for custom behaviors.
- **[Omniscript Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_best_practices_8368.htm&release=264.0.0&type=5)**  
    Enhance the performance and usability of Omniscripts by following the recommended Omniscript best practices.