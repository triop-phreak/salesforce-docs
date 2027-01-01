---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d16e9b17a22d91aa6b70fbb406aea558faceddee0cc44777cfa2cd4f64ee9bf3
title: Create Eligibility Rules for Catalog Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_item_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_item_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fcb37858f0563a19a40fd3e389b26fa704878165ac91c961b9083141e34a21b
description: Create eligibility rules for your catalog items to ensure that service catalog items are tailored and exposed to the specific needs of their audience. Eligibility rules also prevent end users from viewing catalog items they aren’t permitted to use.
products:
  - Service Cloud
release: "264"
---
# Create Eligibility Rules for Catalog Items

Create eligibility rules for your catalog items to ensure that service catalog items are tailored and exposed to the specific needs of their audience. Eligibility rules also prevent end users from viewing catalog items they aren’t permitted to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You must have catalog items created to set eligibility rules for catalog items.

1. From Setup, in the Quick Find box, enter Service Catalog. Under Process Automation, select **Service Catalog**, then select **Catalog Eligibility**.
2. To create an eligibility rule, click **New**.
3. In Rule Information, enter a name and description for your eligibility rule.
4. In Status, select the checkbox to create your rule in an active state.
5. In Rule Conditions, choose to apply the filter criteria when any condition is met or when all conditions are met.
6. Click **Add Condition**, and then select a Source, Operator, and Value for your rule.
    
    The Source, Operator, and Value dictate how your rule executes. You can use all fields with the Lookup, Picklist, or Boolean type on the User, Account, and Contact objects as a source for your rule. A condition can have only one source, and you can add up to five conditions for an eligibility rule.
7. Save your work.
    
    Your new eligibility rule appears under Catalog Eligibility in Setup. You can view the catalog items covered by the eligibility rule by clicking ![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/svc_downward_arrow.png) then **View**, and then **Related**.

You can edit, clone, and delete eligibility rules in Catalog Eligibility.

## Assign an Eligibility Rule to a Catalog Item

You can assign eligibility rules to an individual catalog item.

1. From Setup, in the Quick Find box, enter Service Catalog. Under Process Automation, select **Service Catalog**, and then select **Catalog Management**.
2. Using the search bar, locate the catalog item you want to assign the eligibility rule to, click ![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/svc_downward_arrow.png), and then click **Edit**.
3. In the Catalog Item Builder, select **External Access**.
4. Under Guest Visibility, disable the **Guest Visibility** toggle.
5. In Customer Eligibility, turn off **Allow customers to access catalog items after authentication**.
6. To select the eligibility rules you want to assign, click **Apply Rules**.
    
    You can apply a maximum of three eligibility rules to a catalog item.
7. Save your work.

Check out this video for more details on eligibility rules.