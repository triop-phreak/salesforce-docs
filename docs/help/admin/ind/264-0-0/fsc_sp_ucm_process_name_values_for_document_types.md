---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5580489e720724bf3952c374cfe3aebabbe860abea0a2fff479528566503a13a
title: Process Name Values for Service Process Document Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_sp_ucm_process_name_values_for_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_sp_ucm_process_name_values_for_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8637883edf67ee2e8f1cacef79c4730e156bdb52837e2d8617b6e4c4cb261a16
description: Review the process name values required to configure your decision matrix for retrieving service process document types.
products:
  - Financial Services
release: "264"
---
# Process Name Values for Service Process Document Types

Review the process name values required to configure your decision matrix for retrieving service process document types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

Inside the intake Omniscript for specific service processes, a dedicated Integration Procedure element passes a ProcessName key in its Extra Payload section. The value of this key acts as the input to the GetAllRequiredDocumentTypes decision matrix. Map these exact values in your matrix to make sure that the correct document requirements load for each service process.

   
| Service | Integration Procedure Element in Omniscript | Integration Procedure Name | Process Name Value |
| --- | --- | --- | --- |
| Update Profile | GetDocumentTypes | FSCWlth\_GetAllDocumentTypes | FSCWlth\_UpdateProfile |
| Manage Credit Limit | GetDocumentTypes | FSCWlth\_GetAllDocumentTypes | FSCRtl\_ManageCreditLimit |
| Set Up Required Minimum Distribution | GetDocumentTypes | FSCWlth\_GetAllDocumentTypes | FSCWlth\_SetupRequiredMinimumDistribution |
| Address Update | GetAllDocumentTypesIP | FSCAddressUpdate\_GetDocumentTypes | AddressUpdate |