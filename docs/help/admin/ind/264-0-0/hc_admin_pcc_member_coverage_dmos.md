---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94e09b228ef7e60c56f7f8848c32c9c63ce005178c456d62434ab9d5b531a7fd
title: Data Model Objects for Member Coverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_member_coverage_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8991d5fbcab27ee74de3aa516c4ef58cdda5efe2fe612e438f00e1d0db7f074
description: To map member coverage data streams accurately, reference the required fields for each member coverage Data Model Object (DMO).
products:
  - Health
release: "264"
---
# Data Model Objects for Member Coverage

To map member coverage data streams accurately, reference the required fields for each member coverage Data Model Object (DMO).

## Individual

 
| Field | Role |
| --- | --- |
| Individual ID | Primary Key |
| First Name | Text |
| Last Name | Text |
| Birth Date | Date |
| External Record ID | Text |
| Age | Number |
| Gender | Text |

## Member Plan

 
| Field | Role |
| --- | --- |
| Member Plan ID | Text |
| Member Individual | Text |
| Name | Text |
| Subscriber Individual | Text |
| Member Number | Text |
| Group Number | Text |
| Plan Status | Text |
| Plan Type | Text |
| Effective From Date | Date |
| Effective To Date | Date |
| Relationship To Subscriber | Text |
| Primary Care Physician Name | Text |
| Healthcare Payer Network | Text |

## Coverage Benefit

 
| Field | Role |
| --- | --- |
| Coverage Benefit | Primary Key |
| Member Plan | Text |
| Name | Text |
| Coverage Type | Text |
| Is Active | Boolean |
| Benefit Period Start Date | Date |
| Benefit Period End Date | Date |
| In-Network Indv Ded Limit Amt | Number |
| In-Network Individual Ded Amt | Number |
| In-Network Indv Ded Rmn Amt | Number |
| In-Network Family Ded Limit Amt | Number |
| In-Network Indv OOP Limit Amt | Number |
| In-Network Family OOP Limit Amt | Number |
| In-Network Indv OOP Amt | Number |
| In-Network Indv OOP Rmn Amt | Number |
| Out-of-Network Indv Ded Limit Amt | Number |
| Out-of-Network Family Ded Limit Amt | Number |
| Out-of-Network Indv OOP Limit Amt | Number |
| Out-of-Network Family OOP Limit Amt | Number |
| Primary Care Copay Amount | Number |
| Specialist Consultation Copay Amount | Number |
| Emergency Treatment Copay Amount | Number |
| Urgent Care Copay Amount | Number |
| In Network Coinsurance Percentage | Number |
| Out of Network Coinsurance Percentage | Number |
| Deductible Notes | Text |
| Copay Note | Text |
| Coinsurance Note | Text |
| Out of Pocket Payment Notes | Text |
| Benefit Note | Text |
| Disclaimer | Text |

## Coverage Benefit Item

 
| Field | Role |
| --- | --- |
| Coverage Benefit Item ID | Primary Key |
| Coverage Benefit | Text |
| Name | Text |
| Benefit Category | Text |
| Is Active | Boolean |
| Coverage Level | Text |
| Service Type | Text |
| Is In Plan Network | Boolean |
| Is Preauthorization Required | Boolean |
| In Network Coverage Description | Text |
| Out of Network Coverage Description | Text |
| Does Deductible Apply | Boolean |
| Additional Information Note | Text |
| Time Period Description | Text |

## Coverage Benefit Item Limit

 
| Field | Role |
| --- | --- |
| Coverage Benefit Item Limit ID | Primary Key |
| Coverage Benefit Item | Text |
| Care Limit Type | Text |
| Name | Text |
| Network Type | Text |
| Term Type | Text |
| Limit Note | Text |
| Allowed Limit Value | Text |
| Applied Limit Value | Text |

## Care Limit Type

 
| Field | Role |
| --- | --- |
| Care Limit Type ID | Primary Key |
| Limit Type Code | Text |
| Metric Type | Text |