---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 325c313007ac48ebb12c180053257f3d78329725941167c0543eabef1efb7e1d
title: Required OmniScript Components for Address Update Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 521dc3005a845c5b367e7408bacac083ea2310145fa867625c9c414cba1cbd19
description: Check that the required components are in place in Salesforce to support Address Update Service Process. The Address Update OmniScript calls the following Integration Procedures, Omnistudio Data Mappers, FlexCards, LWCs (Lightning Web Components), and Apex classes.
products:
  - Financial Services
release: "264"
---
# Required OmniScript Components for Address Update Service Process

Check that the required components are in place in Salesforce to support Address Update Service Process. The Address Update OmniScript calls the following Integration Procedures, Omnistudio Data Mappers, FlexCards, LWCs (Lightning Web Components), and Apex classes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Integration Procedures

- FSCAddressUpdate\_GetDocumentTypes
- FSCAddressUpdate\_CreateCase

Data Mapper

- FSCAddressUpdateAccountDetails (Extract)

FlexCards and LWC

- FSCDisplayCustomerAddressestoUpdate\_1\_Salesforce
- FSCDisplayFinancialAccountsAddressestoUpdate\_1\_Salesforce
- FSCDisplayCustomerAddresses\_1\_Salesforce
- FSCDisplayAccountLevelAddresses\_1\_Salesforce
- FSCDisplayUploadedFileNames\_1\_Salesforce
- FSCDisplayCaseConfirmationIcon\_1\_Salesforce

Expression Sets

- GetAllDocumentTypes

Apex Classes

- The AddressUpdateHelperFunctions.Apex class handles some of the complex business logic behind the OmniScript.

#### See Also

- [AddressUpdateHelperFunctions Class](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/apex_class_fscserviceprocesses_AddressUpdateHelperFunctions.htm)