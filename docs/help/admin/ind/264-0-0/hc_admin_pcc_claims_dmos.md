---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b1f1d660c2dc0c8b15f7f35736b9d7358142c21482848738208dc86a34013cb
title: Data Model Objects for Claims Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_claims_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae85350398569532cde67b2a877bb596eed8c343586734c1abc7c0f7b3f9365
description: Use these Data Model Object (DMO) field mappings when you configure data streams for claims data.
products:
  - Health
release: "264"
---
# Data Model Objects for Claims Data Streams

Use these Data Model Object (DMO) field mappings when you configure data streams for claims data.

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

## Claim

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Claim ID | Primary Key | Claim Number |
| Billing Start Date | Date | Service Start Date |
| Billing End Date | Date | Service End Date |
| Initiation Date | Date | Claim Creation Date |
| Claimant | Text | Patient |
| Servicing Location | Text | Servicing Facility |
| Name | Text | Claim Name |
| Description | Text | Claim Description |
| Summary | Text | Claim Summary |
| Category | Text |   |
| Type | Text |   |
| Subtype | Text |   |
| Status | Text |   |
| Reason Type | Text | Status Reason |
| Reason | Text | Status Reason Detail |
| Billed Amount | Number | Provider Full Amount |
| Submitted Amount | Number | Provider Billed |
| Total Eligible Amount | Number | Plan Coverage |
| Total Payable Amount | Number | Plan Paid |
| Claim Payment | Text |   |
| Total Copay Amount | Number | Copay |
| Total Coinsurance Amount | Number | Coinsurance |
| Total Deductible Amount | Number | Deductible |

## Claim Line Item

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Claim ID | Text | Claim Number |
| Claim Item ID | Text |   |
| Name | Text | Claim Item Name |
| Claim Participant ID | Text | Provider |
| Service Start Date | Datetime |   |
| Service End Date | Datetime |   |
| Item Category | Text | Service Category |
| Item Code | Text | Service Code |
| Quantity | Number | Service Units |
| Unit Price Amount | Number | Service Unit Price |
| Total Amount | Number | Service Total Price |
| Eligible Amount | Number | Plan Coverage |
| Payable Amount | Number | Plan Paid |
| Copay Amount | Number | Copay |
| Coinsurance Amount | Number | Coinsurance |
| Deductible Amount | Number | Deductible |

## Claim Participant

 
| Field | Role |
| --- | --- |
| Claim | Text |
| Claim Participant ID | Primary Key |
| Name | Text |
| Participant | Text |
| Claim Participant Role | Text |
| Participant Qualification Code | Text |
| Insurance Policy Participant | Text |

## Individual

 
| Field | Role |
| --- | --- |
| Individual ID | Primary Key |
| First Name | Text |
| Last Name | Text |
| Birth Date | Date |
| External Record ID | Text |

## Healthcare Provider

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Full Name | Text | Provider Name |

## Healthcare Provider NPI

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Healthcare Provider | Text |   |
| National Provider Identifier | Text | NPI |

## Healthcare Facility

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Healthcare Provider | Text |   |
| Name | Text | Servicing Facility |

## Claim Payment

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Claim | Text |   |
| Name | Text | Payment Name |
| Status | Text | Payment Status |
| Payment Amount | Number |   |
| Payment Date Time | Datetime | Payment Date |
| Payment Type | Text |   |
| Payment Identifier | Text |   |
| Cancellation Date Time | Datetime | Cancellation Date |
| Adjusted Amount | Number | Adjustment Amount |
| Adjustment Reason | Text |   |

## Claim Coverage

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Claim | Text |   |
| Claim Coverage Status | Text | Coverage Status |
| Insurance Policy Coverage | Text |   |
| Claim Item | Text |   |
| Claim Participant | Text |   |

## Claim Payment Detail

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Name | Text | Payment Detail Name |
| Claim Item | Text |   |
| Claimed Amount | Number | Item Claimed Amount |
| Adjusted Amount | Number | Item Paid Amount |
| Claim Participant Recipient | Text |   |
| Claim Payment Detail Status | Text | Item Payment Status |
| Claim Payment Detail Type | Text | Item Payment Type |

## Claim Diagnosis

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Claim | Text |   |
| Claim Item | Text |   |
| Diagnosis Reference Record | Text |   |

## Claim Supporting Information

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Claim | Text |   |
| Information Category Code | Text | Information Category |
| Information Sub Category | Text |   |
| Reason Type | Text |   |
| Information Code | Text | Information Identifier |
| Claim Item | Text |   |
| Effective Start Date | Date |   |
| Effective End Date | Date |   |

## Patient Health Condition

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Patient | Text |   |
| Health Condition Status | Text |   |
| Health Condition Type | Text |   |
| Onset Start Date Time | Datetime | Onset Start |
| Reported Date Time | Datetime | Reported Date |

## Care Processing Error

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Care Ref Record | Text | Care Reference Record |
| Care Processing Error Name | Text | Error Name |
| Description | Text | Error Description |
| Error Code Set | Text | Error Code |

## Claim Case

  
| Field | Role | Label (if different than the DMO Label) |
| --- | --- | --- |
| Id | Primary Key |   |
| Claim | Text |   |
| Name | Text | Case Name |