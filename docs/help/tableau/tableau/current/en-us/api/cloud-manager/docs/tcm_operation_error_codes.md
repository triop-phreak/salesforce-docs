---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ae57f031022d7e594376120da5ad88157edc429126dd51b1fe082e55d52d191
title: Tableau Cloud Manager Operation Error Codes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/cloud-manager/docs/tcm_operation_error_codes.md
canonical_url: https://help.tableau.com/current/api/cloud-manager/en-us/docs/tcm_operation_error_codes.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3873dd0cc824f21de365d4fa34518393c2ad4ad01988c6b0726b7f1a8a9e3fc4
description: Documentation for the Tableau Cloud Manager
---
# Tableau Cloud Manager Operation Error Codes

  

The following numbered error codes may be returned by a request to [List status for user job](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getBulkOperationDetails) the Tableau Cloud Manager API when an operation fails.

| Error Code | Message | Description |
| --- | --- | --- |
| `E_400_USR_SVC_2006` | USER\_SERVICE\_UNSUPPORTED\_SITE\_ROLE\_STATUS\_TRANSITION | Site role transition not allowed for user |
| `E_400_USR_SVC_2009` | USER\_SERVICE\_UNSUPPORTED\_OPERATION | Unsupported operation requested |
| `E_400_USR_SVC_2010` | USER\_SERVICE\_REQUEST\_HANDLING\_FAILED | Invalid arguments in request |
| `E_400_USR_SVC_2012` | USER\_SERVICE\_TENANT\_STATUS\_NOT\_ALLOWED | Operation not allowed on inactive tenant |
| `E_400_USR_SVC_2017` | USER\_SERVICE\_DEFAULT\_IDP\_HANDLING\_FAILED | Default identity provider is not supported for this site |
| `E_403_USR_SVC_2016` | USER\_SERVICE\_REQUEST\_FORBIDDEN | Request forbidden |
| `E_403_USR_SVC_2017` | USER\_SERVICE\_LICENSE\_LIMITS\_REACHED | Request forbidden: license limits reached |
| `E_403_USR_SVC_2018` | USER\_SERVICE\_SITE\_SETTINGS\_LIMITS\_REACHED | Request forbidden: site settings limits reached |
| `E_403_USR_SVC_2019` | USER\_SERVICE\_HEADER\_VALIDATION\_FAILED | Header validation failed |
| `E_403_USR_SVC_2022` | INVALID\_CALLER\_TO\_ADD\_SUPPORT\_USER | Support user cannot be added |
| `E_403_USR_SVC_2023` | UPDATE\_TO\_SUPPORT\_USER\_FORBIDDEN | Support user cannot be updated |
| `E_404_USR_SVC_2020` | ENTITY\_NOT\_FOUND | Tenant, site, or user could not be found |
| `E_404_USR_SVC_2022` | EXPIRED\_ENTITY\_FOUND | Expired tenant administrator role invitation |
| `E_405_USR_SVC_2025` | USER\_SERVICE\_SELF\_DELETION\_NOT\_ALLOWED | Tenant administrator cannot delete themselves |
| `E_405_USR_SVC_2024` | USER\_SERVICE\_METHOD\_NOT\_ALLOWED | Operation not allowed. |
| `E_409_USR_SVC_2025` | CONFLICT\_IN\_OPERATION | Tenant, site, or user already in expected state |
| `E_500_USR_SVC_3901` | DYNAMO\_DB\_OP\_FAILED | Tenant, site, or user changes could not be saved |
| `E_500_USR_SVC_3902` | DYNAMO\_DB\_CONCURRENT\_MODIFICATION\_EXCEPTION | More than one process is trying to update the same tenant, site, or user |
| `E_500_USR_SVC_4000` | UNKNOWN\_ERROR | Unknown error occurred |
| `E_400_USR_SVC_4001` | USER\_SERVICE\_BULK\_OP\_REQUEST\_HANDLING\_FAILED | Job failed: request handling error |
| `E_400_USR_SVC_4020` | USER\_SERVICE\_BULK\_OP\_FILE\_NOT\_FOUND | Job failed: file not found |
| `E_400_USR_SVC_4022` | USER\_SERVICE\_BULK\_OP\_JOB\_NOT\_FOUND | Job failed: specified ID not found |
| `E_400_USR_SVC_4016` | USER\_SERVICE\_BULK\_JOB\_IN\_INVALID\_STATE | Job failed: invalid state |
| `E_400_USR_SVC_4024` | USER\_SERVICE\_BULK\_OP\_WORK\_AREA\_RECORD\_NOT\_FOUND | Job failed: work area record not found |
| `E_400_USR_SVC_4025` | USER\_SERVICE\_BULK\_OP\_WORK\_AREA\_RECORD\_IN\_INVALID\_STATE | Job failed: work area record in invalid state |
| `E_400_USR_SVC_4026` | USER\_SERVICE\_BULK\_OP\_STAGE\_NOT\_FOUND | Job failed: stage not found |
| `E_400_USR_SVC_4027` | USER\_SERVICE\_BULK\_OP\_TYPE\_NOT\_FOUND | Job failed: type not found |
| `E_404_USR_SVC_4601` | TENANT\_SERVICE\_ENTITY\_NOT\_FOUND | Tenant or site not found |
| `E_400_USR_SVC_4602` | TENANT\_SERVICE\_VALIDATION\_FAILED | Invalid tenant request |
| `E_500_USR_SVC_4603` | TENANT\_SERVICE\_ORCHESTRATION\_FAILED | Internal tenant error |
| `E_404_USR_SVC_4604` | TENANT\_SERVICE\_RESPONSE\_NOT\_FOUND | Specified tenant not found |
| `E_404_USR_SVC_4701` | URS\_RESPONSE\_NOT\_FOUND | User migration error: work flow ID not found |
| `E_500_USR_SVC_4702` | URS\_ORCHESTRATION\_FAILED | User migration error: user synchronization failed |
| `E_409_USR_SVC_4703` | USER\_SYNC\_ALREADY\_IN\_PROGRESS | User migration error: User synchronization to pod already in progress |
| `E_500_USR_SVC_4801` | ENTITLEMENT\_SERVICE\_ORCHESTRATION\_FAILED | Entitlement service error |
| `E_404_USR_SVC_4802` | ENTITLEMENT\_SERVICE\_RESPONSE\_NOT\_FOUND | Entitlement not found |
| `E_500_USR_SVC_5101` | EXTERNAL\_SERVICE\_RESPONSE\_VALIDATION\_FAILED | Unknown error |