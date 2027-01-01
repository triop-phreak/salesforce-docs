---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b171d2f1ba6bc7cd20fd0b49b1966d6a16a5450a2d5213e88c5e779fa805eef
title: Student Success Hub Entity Relationship Diagrams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_learn_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_learn_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19776998a8e64b5941fcb656aaf568850e7c767e9af67a33634602e220d4dbd3
description: See how Student Success Hub, EDA, K-12 Architecture Kit, and Salesforce standard objects relate.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub Entity Relationship Diagrams

See how Student Success Hub, EDA, K-12 Architecture Kit, and Salesforce standard objects relate.

Get familiar with the relationships between the objects and entities in Student Success Hub by reviewing the relationships in the diagrams. To learn more about the Student Success Hub data model, use Schema Builder, the visual inspection tool in Setup. When implementing Student Success Hub, consider the entire Education Data Architecture (EDA) and K-12 Architecture Kit data models because they represent the 360-degree view of a student. For more information, see [EDA Entity Relationship Diagram](https://help.salesforce.com/s/articleview?id=sfdo.eda_entity_relationship_diagram.htm) and [K-12 Architecture Kit Entity Relationship Diagram](https://help.salesforce.com/s/articleview?id=sfdo.k12_erd.htm).

- **[Student Success Hub K-12 Entity Relationships](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_learn_data_model.htm&release=264.0.0&type=5)**  
    In K-12 orgs, Student Success Hub extends the Contact-centered data model used by K-12 Architecture Kit.
- **[Student Success Hub Higher Ed Entity Relationships](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_learn_data_model.htm&release=264.0.0&type=5)**  
    In higher ed orgs—or any org licensed and configured for student users and Experience Cloud sites—Student Success Hub uses EDA as the foundation of the same Contact-centered data model.

## Student Success Hub K-12 Entity Relationships

In K-12 orgs, Student Success Hub extends the Contact-centered data model used by K-12 Architecture Kit.

Every student Contact is related to a single Case that represents the entirety of a student's interactions, activities, and assigned support staff. A Case is a standard Salesforce object, customized to serve as the Student Record Case. This Student Record Case has a related success team, Tasks, Success Plans, Alerts, and more. Student Success Hub also uses Case Team Members, Case Team Roles, and standard Task and Event objects.

![Student Success Hub K-12 entity relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_erd_k12.png)

## Student Success Hub Higher Ed Entity Relationships

In higher ed orgs—or any org licensed and configured for student users and Experience Cloud sites—Student Success Hub uses EDA as the foundation of the same Contact-centered data model.

In this model, student Contact is related to a single Case that represents the entirety of a student's interactions, activities, and assigned support staff. In higher ed orgs, a Student Record Case can be related to success teams, Tasks, Success Plans, Alerts, Appointments, Support Pools, and to the objects used by Pathways, the degree-planning tool.

![Student Success Hub data model that uses EDA](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_erd_hed.png)