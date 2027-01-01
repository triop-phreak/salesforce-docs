---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606d3c63470e5d4e6f8b60dac2b89faebcdd8cb73668c6eaa75f49e5a78c95c3
title: Data Models for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7716b87354f06f3547429dffc37df7be69c3364a342ca207af45ef2bfc244da
description: Learn how we’ve adapted the Salesforce data model to create a foundation for industries that require a structured, flexible B2C data model. New custom fields on the Account and Contact standard objects let us model clients. New custom objects let us model client financials, relationship groups, and more.
products:
  - Financial Services
release: "264"
---
# Data Models for Financial Services Cloud

Learn how we’ve adapted the Salesforce data model to create a foundation for industries that require a structured, flexible B2C data model. New custom fields on the Account and Contact standard objects let us model clients. New custom objects let us model client financials, relationship groups, and more.

- **[Financial Services Cloud Data Models](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_diagram.htm&release=264.0.0&type=5)**  
    Learn about the objects and relationships within the Financial Services Cloud data model that represent a person along with their relationships and financial activities.
- **[How Is a Person Modeled in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_person_overview.htm&release=264.0.0&type=5)**  
    Financial Services Cloud represents a person in one of two ways: person accounts or the individual model. Person accounts provide better support for B2C activities for most organizations and are enabled in FSC trial orgs and new installations. Salesforce supports the individual model for FSC orgs with existing individual model implementations only.
- **[What Is a Group in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_group.htm&release=264.0.0&type=5)**  
    A group gives insight into a customer’s financial circles, such as a household with its family members and professional connections. A group provides an overall view of its members by rolling up their information. You can extend a group with custom fields and more.
- **[What Is a Relationship in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_relationship.htm&release=264.0.0&type=5)**  
    In addition to recording complex, multi-party relationships using groups, Financial Services Cloud also models one-to-one relationships between people and businesses. These relationships help you understand spheres of influence and spans of control.
- **[How Are Employment and Education Modeled in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_emp_ed.htm&release=264.0.0&type=5)**  
    Custom objects represent employment and education information. In the individual model, these objects are related to the contact object.
- **[How Are Identification Documents, Other Assets, Liabilities, Goals, and Revenue Modeled in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_other_financials.htm&release=264.0.0&type=5)**  
    Custom objects are used to represent other assets, liabilities, and goals. In the individual model, these objects are related to the account object.
- **[How Are Financial Accounts Modeled?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_fin_accounts.htm&release=264.0.0&type=5)**  
    You can either use standard objects or managed package objects to represent financial accounts and the parties involved with their financial accounts.
- **[How Are Leads and Opportunities Modeled in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_leads.htm&release=264.0.0&type=5)**  
    Standard objects record details about new customer leads and the opportunities to provide customers with new products.
- **[Tools for Getting Oriented to Financial Services Cloud Data Models](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_inspect_tools.htm&release=264.0.0&type=5)**  
    Review the objects that come with Financial Services Cloud using Schema Builder, the data model viewing tool, along with the Object Manager and the Enterprise WSDL file generator.