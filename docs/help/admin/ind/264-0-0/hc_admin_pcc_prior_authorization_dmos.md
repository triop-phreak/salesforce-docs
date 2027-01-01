---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e1740872e380c7f75f0589b0044f718d5ff55779086a8da1a7fbc50f22a0fff
title: Data Model Objects for Prior Authorization Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_prior_authorization_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf2fa953b60d849851d6d40f0866117d04937388496f310aa5574fcdc10d1a1d
description: Use these Data Model Object (DMO) field mappings when you configure data streams for prior authorization data.
products:
  - Health
release: "264"
---
# Data Model Objects for Prior Authorization Data Streams

Use these Data Model Object (DMO) field mappings when you configure data streams for prior authorization data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

## Case

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Case Id | Text - Primary Key | Case ID |
| Case Number | Text |   |
| External Record Id | Text | External Case |
| Subject | Text | Case Details |
| Case Sub Status | Text | Decision |
| Case Priority | Text | Priority |
| Escalated | Text |   |
| Escalation Date | Datetime |   |
| Individual | Text | Requestor Full Name |
| Assigned User | Text | Request Assigned To |

## Care Request

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Authorization Reference Identifier | Text | Prior Auth ID |
| Name | Text | Prior Auth Name |
| Request Type | Text | Prior Auth Type |
| Requested Date | datetime |   |
| Recieived Date | Datetime | Request Received Date |
| Request Due Date | Datetime |   |
| Claim Number | Text | Associated Claim Number |
| Effective From Date | Datetime | Prior Auth Effective Start Date |
| Effective To Date | Datetime | Prior Auth Effective End Date |
| Expiration Date | Datetime | Prior Auth Expiration Date |
| Requesting Practitioner | Text | Requesting Provider Name |
| Requesting Practitioner Specialty | Text | Requesting Provider Specialty |
| Servicing Practitioner Id | Text | Servicing Provider Name |
| Servicing Practitioner Specialty | Text | Servicing Provider Specialty |
| Service Date | Date |   |
| Servicing Facility | Text | Deductible |
| Appointed Representative | Text |   |
| Member | Text | Member Full Name |
| Member Insurance Identifier | Text | Member ID |
| Member Primary Plan | Text | Primary Plan |
| Member Secondary Plan | Text | Secondary Plan |
| Health Plan Subscriber | Text | Subscriber Full Name |
| Subcriber Member Identifier | Text | Subscriber ID |
| Decision Reason | Text |   |
| Decision Reason Description | Text | Decision Description |
| Decision Date | Datetime |   |
| Decision Notes | Text |   |

## Care Request Item

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Authorization Ref Identifier | Text | Prior Auth ID |
| Auth Approval Identifier | Text | Auth Approval ID |
| Name | Text | Prior Auth Item Name |
| Reason Code | Text | Prior Auth Reason Code |
| Reason Status | Text | Prior Auth Item Status |
| Reason Status Type Id | Text | Prior Auth Item Status Reason |
| Type | Text | Prior Auth Item Type |
| Service Category | Text | Prior Auth Item Service Category |
| Procedure Code | Text | Prior Auth Item Procedure Code |
| Procedure Code Set | Text | Prior Auth Item Procedure Code Set |
| FreeFormProcedureDescription | Text | Prior Auth Item Procedure Description |
| Quantity | Number | Prior Auth Item Requested Quantity |
| Approved Quantity | Number | Prior Auth Item Approved Quantity |
| Denied Service Quantity | Number | Prior Auth Item Denied Quantity |
| Service Effective Date | Date | Prior Auth Item Rqst Item Effective Date |
| Service End Date | Date | Prior Auth Item Rqst Item End Date |
| Servicing Facility | Text | Prior Auth Item Servicing Facility |
| Servicing Provider | Text | Prior Auth Servicing Provider |

## Care Request Drug

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Name | Text | Drug Name |
| AuthorizationRefIdentifier | Text | Prior Auth ID |
| Priority | Text | Drug Request Priority |
| Request Type | Text | Drug Request Type |
| Status | Text | Drug Request Status |
| Status Reason | Text | Drug Request Status Reason |
| Drug Code | Text |   |
| Requested Units | Number | Drug Requested Units |
| Therapy Duration | Number |   |
| Approved Units | Number | Drug Request Approved Units |
| Denied Units | Number | Drug Request Denied Units |
| Dose | Text | Drug Request Dose |
| Days Supply | Number | Drug Request Days Supply |
| Frequency | Text |   |
| Dispenser Name | Text |   |
| Dispensing Pharmacy | Text |   |
| Dispener Address | Text |   |
| Dispenser Phone Number | Text |   |

## Healthcare Provider

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Provider Id | Text | Provider ID |
| Full Name | Text | Provider Name |

## Healthcare Provider NPI

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Provider | Text | Provider ID |
| Healthcare Provider NPI ID | Text | Provider NPI ID |
| National Provider Identifier | Text | Provider NPI |

## Healthcare Facility

  
| Field | Data Type | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Provider | Text | Provider ID |
| Id | Text | Facility ID |
| Name | Text | Facility Name |

## Individual

 
| Field | Data Type |
| --- | --- |
| Individual ID | Text - Primary Key |
| First Name | Text |
| Last Name | Text |
| Birth Date | Date |
| External Record ID | Text |