---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c292bbfb350d35ed7c33377e0c32ac1e60acab70212fa5a9ae51ccece8364d7c
title: How Groups and Households Are Modeled in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_household_group_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_household_group_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2638567fd07b0f521307910cb8aa2160daa685b871bb8f02ba83be769d687630
description: To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).
products:
  - Automotive
release: "264"
---
# How Groups and Households Are Modeled in Automotive Cloud

To show how different relationship groups are represented in Automotive Cloud, we’ll use the example of Neo Motors, an automotive original equipment manufacturer (OEM).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Accounts and Contacts

Neo Motors creates accounts and contacts in Salesforce to track dealerships, companies, households, and customers. Here’s a list of some of their accounts.

  
| Account Name | Type | Description |
| --- | --- | --- |
| Dream Dealers Dallas | Business | A sales dealership in Dallas that sells Neo Motors vehicles and caters to different customers. |
| Smith Household | Business | A family living in Dallas who has purchased Neo Motors vehicles and accessories. |
| Mason Household | Business | A family living in Dallas who has purchased Neo Motors vehicles and accessories. |
| Lakeview Society | Business | A housing community in Dallas that has multiple apartments, each of which are customers of Neo Motors. The housing community has also purchased vehicles for shuttle services. |
| BlackRobe Legal Firm | Business | A law firm in Dallas that provides legal consulting to multiple Neo Motors customers. |
| Acme Financials | Business | A bank in Dallas that has purchased vehicles from Neo Motors. Also, some bank employees have personal cars that are from Neo Motors. |
| Paul Ahmed | Person | An individual living in Dallas who is a regular customer at Dream Dealers, purchasing a fleet of cars for his business. |

Here’s a list of primary contacts related to the accounts.

  
| Contact | Account | Description |
| --- | --- | --- |
| Ron Duke | Dream Dealers Dallas | Ron is a sales representative at the dealership and a preferred sales rep for many customers. |
| John Smith | Smith Household | John is the father in the household and an earning member. |
| Tina Mason | Mason Household | Tina is the mother in the household and an earning member. |
| Leah Smith | Smith Household | Leah is John’s daughter, currently a student. |
| Paul Ahmed | Paul Ahmed | A contact with the same name is created when you create a Person Account record. So, Paul Ahmed is a person account and a contact. |

The large BlackRobe Legal Firm, Lakeview Society, and Acme Financials accounts have multiple Contact records, which aren’t listed here.

## Account Contact Relationships

Neo Motors associates Contact records with multiple Account records. The contact has a primary account (Account 1), and a secondary account (Account 2).

   
| Contact | Account 1 | Account 2 | Description |
| --- | --- | --- | --- |
| Ron Duke | Dream Dealers Dallas | Paul Ahmed | Ron is a primary contact at the dealership, but he’s also the regular sales rep for Paul. |
| Leah Smith | Smith Household | Mason Household | Leah spends her time between the Smith and Mason households because John and Tina are separated. |
| John Smith | Smith Household | Acme Financials | John is a member of the Smith household and an employee at Acme Financials. |
| Tina Mason | Mason Household | BlackRobe Legal Firm | Tina is a member of the Mason household and also a regular client for the law firm. |

## Party Role Relationships

Neo Motors defines the roles in a relationship between two parties. The type of relationship can be between two accounts or between two contacts. A reciprocal relationship is where two parties are related in a way that one completes the other and the inverse relationship is known. For example, in a husband-wife relationship, the inverse is always wife-husband, and there’s a one-on-one relation. But in a colleague-colleague relationship, the roles are linear, and each party can have multiple colleague relationships.

   
| Role | Related Role | Reciprocal? | Description |
| --- | --- | --- | --- |
| Husband | Wife | Yes | Two contacts, John Smith and Tina Mason, are related in a marital relationship and their roles are reciprocal. |
| Father | Daughter | Yes | Two contacts, John Smith and Leah Smith, are related in a parent-child reciprocal relationship. |
| Mother | Daughter | Yes | Two contacts, Tina Mason and Leah Smith, are related in a parent-child reciprocal relationship. |
| Lawyer | Household | No | Two accounts, BlackRobe Legal Firm and Mason Household, are related in a non-reciprocal relationship. |
| Community | Household | No | Two accounts, Lakeview Society and Mason Household, are related in a non-reciprocal relationship. A similar record exists between Lakeview Society and Mason Household. |

## Account Account Relationships

Neo Motors defines the relationship between two business accounts and the hierarchy type of the relationships. These records are related to their corresponding Party Role Relationship records.

   
| Account 1 | Account 2 | Hierarchy Type | Description |
| --- | --- | --- | --- |
| Smith Household | Acme Financials | Peer | A member of the household receives official benefits from the banking institution. |
| Mason Household | BlackRobe Legal Firm | Peer | A member of the household receives legal aid from the institution. |
| Lakeview Society | Smith Household | Parent | Multiple households roll up to a large housing community. An inverse relationship record is automatically created between the account. |
| Lakeview Society | Mason Household | Parent | Multiple households roll up to a large housing community. An inverse relationship record is automatically created between the accounts. |
| Smith Household | Lakeview Society | Child | The inverse relationship between the accounts. |
| Mason Household | Lakeview Society | Child | The inverse relationship between the accounts. |

## Contact Contact Relationships

Neo Motors defines the relationship between two contacts and the hierarchy type of the relationships. These records are related to their corresponding Party Role Relationship records.

   
| Contact 1 | Contact 2 | Hierarchy Type | Description |
| --- | --- | --- | --- |
| Paul Ahmed | Ron Duke | Peer | The customer receives sales assistance from a dealer rep. |
| Leah Smith | John Smith | Child | Two contacts related to the same account have a relationship between them. An inverse relationship record is automatically created. |
| Leah Smith | Tina Mason | Child | Two contacts related to the same account have a relationship between them. An inverse relationship record is automatically created. |
| John Smith | Leah Smith | Parent | The inverse relationship for two contacts. |
| Tina Mason | Leah Smith | Parent | The inverse relationship for two contacts. |

## Party Relationship Groups

Neo Motors wants to track the cumulative activity of each group or household that purchases vehicles, parts, or accessories from them.

  
| Account | Type | Description |
| --- | --- | --- |
| Acme Financials | Group | Only the employees in the department that’s responsible for purchasing office cars from various dealerships are marked as contacts and are therefore considered members of this group. Neo Motors tracks all vehicles purchased by the banking institution for official purposes. |
| Dream Dealers Dallas | Group | All employees in this dealership are created as Contact records for the partner account and are members of this group. Neo Motors can track the number of vehicles, parts, and accessories purchased by this dealership over time. |
| Mason Household | Household | The account contact relationships for the Mason Household are considered members of this household. Neo Motors can store information about the household’s income, the lifetime count and value of vehicles, parts, and accessories, and services purchased, and the subtype of household, which is nuclear. |
| Smith Household | Household | The account contact relationships for the Smith Household are considered members of this household. Neo Motors can store information about the household’s income, the lifetime count and value of vehicles, parts, and accessories, and services purchased, and the subtype of household, which is nuclear. |