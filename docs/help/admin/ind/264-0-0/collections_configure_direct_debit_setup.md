---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e7d3eb43e57edc9aa414e42abdad2419e2772a47e56487c225552ed7b55fcd3
title: Set Up Mulesoft Integration for Direct Debit Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_configure_direct_debit_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_configure_direct_debit_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9acd4eda68fb457e8a70dba89e6e235640d3e84ff0553ba2e001794ede5d5867
description: Help your collections specialists ‌submit a direct debit request to the core banking system. Collections specialists can request for a direct debit using the Request Direct Debit bulk action on a collections actionable list page. The action initiates a new debit from the customer’s mandated bank account.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Mulesoft Integration for Direct Debit Request

Help your collections specialists ‌submit a direct debit request to the core banking system. Collections specialists can request for a direct debit using the Request Direct Debit bulk action on a collections actionable list page. The action initiates a new debit from the customer’s mandated bank account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

1. To specify an authentication protocol, create an external credential, and then [specify a named credential as the callout endpoint](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&language=en_US).
2. [Create and activate an integration definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&language=en_US). When creating the integration definition, you must specify these details, and save the changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Apex Defined</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">PostDebitInstructions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Apex Class</td><td class="slds-cell-wrap" style="vertical-align:top;">fsc_collection_apex.RequestDirectDebitIntegrationProvider</td></tr></tbody></table>
3. To ensure users can make callouts by using the named credential, [link the external credential principals to permission sets or user profiles](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&language=en_US).
4. [Clone and customize the prebuilt Omniscript](https://help.salesforce.com/s/articleView?id=ind.collections_customize_omniscript_for_direct_debit.htm&release=264.0.0&type=5 "Create a new version of the prebuilt Omniscript, CollectionsRequestDirectDebitForCollectionPlans, set the submit status values for the collection plan status and actionable list member status."), CollectionsRequestDirectDebitForCollectionPlans.

- **[Customize the Prebuilt Omniscript for Direct Debit Request](https://help.salesforce.com/s/articleView?id=ind.collections_customize_omniscript_for_direct_debit.htm&release=264.0.0&type=5)**  
    Create a new version of the prebuilt Omniscript, CollectionsRequestDirectDebitForCollectionPlans, set the submit status values for the collection plan status and actionable list member status.