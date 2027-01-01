---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 747187a952a8543f83649a74914ca87d0849709c0ce9635008bb7b291591e02e
title: Considerations for Complaint Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_considerations_cmplnt_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_cmplnt_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c550799eeaa79f0a19ab3f74bc6568b7857d851995f368344cfa6dec818fc60
description: Keep these considerations and data requirements in mind before you work with Complaint Management.
products:
  - Financial Services
release: "264"
---
# Considerations for Complaint Management

Keep these considerations and data requirements in mind before you work with Complaint Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

Complaint Management uses specific data models and pre-configured components that you can customize to suit your business needs. Review these considerations to understand how custom configurations affect the complaint intake process.

- The FSCComplaintManagementGetCustomerInformation data mapper retrieves customer information but gets only standard financial account record types by default. If you use custom record types in your Salesforce instance for financial accounts, customize the data mapper's extract criteria to include your custom record types.
- When a user files a complaint on behalf of a person account, Salesforce uses Contact-Contact Relationship records to identify the related contact. If the person account doesn’t contain this relationship, the complaint intake Omniscript can’t find the related contact. Make sure that valid contact-contact relationship records exist for person accounts.