---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5456715fb2773d7d7335680a13146ecdae67b81a17c164887dce8e39dc198df1
title: Group Benefits Census Objects in the Salesforce Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_census_objects_in_the_salesforce_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_census_objects_in_the_salesforce_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc4092961cccf2b58686378a78172dc9d2726e8802575bfb958eaa5431be87f8
description: Group Benefit census objects are the building blocks of census management in the Salesforce data model. Standard objects represent statistics about group members, personal information about members and dependents, and associations between members and group contract plans.
products:
  - Insurance
release: "264"
---
# Group Benefits Census Objects in the Salesforce Data Model

Group Benefit census objects are the building blocks of census management in the Salesforce data model. Standard objects represent statistics about group members, personal information about members and dependents, and associations between members and group contract plans.

- Group Census object
    
    Represents a snapshot of statistics about eligible members (employees or members) of a group (employer or association) and their legal dependents. Use this entity in quoting, rating, and the subsequent enrollment process. Child object of employer or group Account.
- Group Census Member object
    
    Represents personal information about a member, for example employee or association member, or their dependents. GroupCensusMember is used to estimate the insurance plan cost for the group. GroupCensusMember is also used in the enrollment process to retrieve the member and dependent details. Child object of GroupCensus.
    
    All employees and their dependents have Group Census Member records. In records that represent a family group, the employee is the primary member of the group. Dependents such as a spouse and children have relationships with the primary member.
    
    Here's an example of a family group:
    
    - David, the employee, is the primary member.
    - Christine, a dependent, is David's spouse.
    - Stephanie, another dependent, is David's child.
    
    ![Census member grid showing family members](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_censusmembers_family_boon.png)
    
    Use the **First Name** and **Last Name** fields to store member names. To save the concatenated name, create a custom field. The **Name** field is reserved for Salesforce's use.
- Group Census Member Plan object
    
    Represents the association of GroupCensusMember and ContractGroupPlan. Use this entity when census data includes previous member enrollment plan details and new member plan details. You can populate GroupCensusMemberPlan by reading the enrollment census in the enrollment services before creating insurance policies.