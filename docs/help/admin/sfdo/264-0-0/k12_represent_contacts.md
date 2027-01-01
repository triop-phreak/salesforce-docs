---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec26688b9ae7220ef55f49174fd5e1d3bac3b73abf30d5a487d0e19b36fd2c7
title: Represent Contacts' Connections to Each Other and to Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_represent_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c934202550b3c49a5d7aa35ceebbf7559d78f2039da93b5d581b192be2177709
description: Use Salesforce objects to identify how the people and programs in your school relate to each other.
products:
  - Education
release: "264"
---
# Represent Contacts' Connections to Each Other and to Accounts

Use Salesforce objects to identify how the people and programs in your school relate to each other.

Think of all the connections between the people at your school and the activities and programs they're involved in. Without understanding these connections, or relationships, the people and activities have no context; they don't tell a story.

For example, the relationship between our student, Elijah, and his grandmother tells us that a family member other than a parent is able to share important information about him. And his connection to the Schoolwide Assistance Account tells us he's receiving additional support.

In K-12 Architecture Kit, we connect the dots using:

- _Relationships_ to connect people (Contacts) to other people, like Elijah to his grandmother.
- _Affiliations_ to connect people (Contacts) to the Accounts that contain the activities or programs they participate in, like Elijah's connection to the Schoolwide Assistance Account.

When you create a Relationship, a “reciprocal relationship” that reflects this same relationship in the other direction is automatically created. For example, when we create a Relationship from Elijah's Contact record to his mother, Juliana Espozito, her Contact record also reflects that she has a son, Elijah.

- **[Connections for Student Contacts](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_contacts.htm&release=264.0.0&type=5)**  
    Relationships represented in Household Accounts include connections to family, but also other important people in a student's educational sphere. Remember that Contacts' connections to other people are represented by Relationships and connections to Accounts are represented by Affiliations.
- **[Connections for Faculty and Others](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_contacts.htm&release=264.0.0&type=5)**  
    Contact records for faculty members show Relationships with other Contacts (like a principal or teacher). They also show Affiliations with Accounts like Educational Institution Accounts (like the school) or Academic Program Accounts (like Third Grade). Known as affiliated Accounts, these types of Accounts are distinct from Household Accounts.

## Connections for Student Contacts

Relationships represented in Household Accounts include connections to family, but also other important people in a student's educational sphere. Remember that Contacts' connections to other people are represented by Relationships and connections to Accounts are represented by Affiliations.

Let’s see what Elijah’s Relationships and Affiliations look like.

![Diagram of student Elijah Espozito's Relationships with people (like counselor or family) and Affiliations with Accounts (like school or grade).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/household-acct-final.jpg)

Notice that Elijah’s enrollment in the school's assistance programs creates an Affiliation with the Schoolwide Assistance Account.

## Connections for Faculty and Others

Contact records for faculty members show Relationships with other Contacts (like a principal or teacher). They also show Affiliations with Accounts like Educational Institution Accounts (like the school) or Academic Program Accounts (like Third Grade). Known as affiliated Accounts, these types of Accounts are distinct from Household Accounts.

Let’s see what Mrs. Valentin’s Relationships and Affiliations look like:

![Diagram of teacher Lorna Valentin's Relationships with people (like an H.R. rep, the school principal, and a student teacher/mentee) and Affiliations with Accounts (like Valley Elementary, Valley School District, and Third Grade)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/valentin-acct.jpg)