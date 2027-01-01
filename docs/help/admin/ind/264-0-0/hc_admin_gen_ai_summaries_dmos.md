---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17382c189b52387f8ac2844353145c2b6b5fcb6eeea6cead0f02ff5d18113192
title: Data Model Objects for Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078f9c97ca4b6a415474679228f742955f14202f29345698e7c240f95f5ac46a
description: Use these Data Model Object (DMO) field mappings when you configure data streams for the Member & Patient Summary and Provider & Facility Summary data graphs.
products:
  - Health
release: "264"
---
# Data Model Objects for Generative AI Summaries

Use these Data Model Object (DMO) field mappings when you configure data streams for the Member & Patient Summary and Provider & Facility Summary data graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Account

 
| Field | Role |
| --- | --- |
| Account Id | Primary Key |
| Individual | Foreign Key |
| Account Name | Text |
| Account Number | Text |
| Account Type | Text |
| External Record Id | Text |
| Individual | Key Qualifier |

## Individual

 
| Field | Role |
| --- | --- |
| Individual ID | Primary Key |
| First Name | Text |
| Last Name | Text |
| Birth Date | Date |
| External Record ID | Text |
| Person Name | Text |
| Primary Account | Text |
| Individual ID | Key Qualifier |
| Primary Account | Key Qualifier |

## Case

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Case Id | Primary Key | Case ID |
| Account | Foreign Key | Account |
| Case Category | Text | Case Category |
| Case Number | Text | Case Number |
| Case Status | Text | Stage |
| Case Sub Status | Text | Decision |
| Case Priority | Text | Priority |
| Escalated | Text | Escalated |
| Escalation Date | Date | Escalation Date |
| Individual | Text | Requestor Full Name |
| Name | Text | Name |
| Account | Key Qualifier | Key Qualifier Account |
| Case Id | Key Qualifier | Key Qualifier Case Id |

## Claim

To pull claims data from external systems, use this DMO to map the external data.

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Claim ID | Primary Key | Claim Number |
| Claimant | Foreign Key | Patient |
| Billing Start Date | Date | Billing Start Date |
| Billing End Date | Date | Billing End Date |
| Initiation Date | Date | Initiation Date |
| Name | Text | Claim Name |
| Summary | Text | Claim Summary |
| Status | Text | Status |
| Reason | Text | Status Reason Detail |
| Billed Amount | Number | Provider Full Amount |
| Finalized Date | Date | Finalized Date |
| Outcome Type | Text | Outcome Type |
| Responsible Party | Text | Responsible Party |
| Unique Identifier | Text | Unique Identifier |
| Claim Id | Key Qualifier | Key Qualifier Claim Id |
| Claimant | Key Qualifier | Key Qualifier Claimant |

## Care Request

To pull prior authorization, appeals, and grievance data from external systems, use this DMO to map the external data.

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Care Request Id | Primary Key | Care Request ID |
| Account | Foreign Key | Account |
| Individual | Foreign Key | Patient |
| Provider | Foreign Key | Provider |
| Care Request Number | Text | Care Request Number |
| Care Request Type | Text | Care Request Type |
| Care Request Status | Text | Status |
| Care Request Sub Status | Text | Sub Status |
| Priority | Text | Priority |
| Requested Start Date | Date | Requested Start Date |
| Requested End Date | Date | Requested End Date |
| Decision Date | Date | Decision Date |
| Decision | Text | Decision |
| Reason | Text | Reason |
| Service Type | Text | Service Type |
| Requesting Provider | Text | Requesting Provider |
| Servicing Provider | Text | Servicing Provider |
| Care Request Id | Key Qualifier | Key Qualifier Care Request Id |
| Account | Key Qualifier | Key Qualifier Account |
| Individual | Key Qualifier | Key Qualifier Individual |
| Provider | Key Qualifier | Key Qualifier Provider |

## Healthcare Provider

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Provider Id | Primary Key | Healthcare Provider ID |
| Provider Service Org Account | Foreign Key | Provider Service Org Account |
| Provider Name | Text | Provider Name |
| Provider Type | Text | Provider Type |
| Healthcare Provider Id | Key Qualifier | Key Qualifier Healthcare Provider Id |
| Provider Service Org Account | Key Qualifier | Key Qualifier Provider Service Org Account |

## Healthcare Provider NPI

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Provider | Primary Key | Healthcare Provider |
| Healthcare Provider NPI ID | Foreign Key | Healthcare Provider NPI ID |
| Healthcare Provider Object | Text | Healthcare Provider Object |
| National Provider Identifier | Text | National Provider Identifier |

## Healthcare Facility

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Healthcare Facility Id | Primary Key | Healthcare Facility ID |
| Account | Foreign Key | Account |
| Healthcare Provider | Foreign Key | Healthcare Provider |
| Facility Name | Text | Facility Name |
| Account Id | Key Qualifier | Key Qualifier Account ID |
| Healthcare Facility Id | Key Qualifier | Key Qualifier Healthcare Facility Id |
| Healthcare Provider | Key Qualifier | Key Qualifier Healthcare Provider |

#### See Also

- [_Salesforce Help_: Data Model Objects (DMOs)](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&language=en_US)