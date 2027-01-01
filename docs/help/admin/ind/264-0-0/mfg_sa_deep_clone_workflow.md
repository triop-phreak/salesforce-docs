---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2796b6676aea075d4a85a91873a775a2e3c094035af4f9e1eef5816ed8e432a3
title: Workflow for Deep Clone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_deep_clone_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fd37bc53a93e49f42b31240bb7d7a9dd9425c3f911a33ed378d4bb1fbf0b452
description: Create a new sales agreement by cloning an existing one, copying all relevant data such as products, pricing, schedules, and custom fields.
products:
  - Manufacturing
release: "264"
---
# Workflow for Deep Clone

Create a new sales agreement by cloning an existing one, copying all relevant data such as products, pricing, schedules, and custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Salesforce Admin

Salesforce admins prepare the Salesforce org, assign permissions to users, and set up Deep Clone and related features.

- [Enable Sales Agreement Foundations in Setup](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US)
- [Assign the required permissions to users](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_permissions.htm&release=264.0.0&type=5 "Enable these features and assign permission sets to users.").
- [Configure Context Service for Deep Clone](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_configure_context_service.htm&release=264.0.0&type=5 "Deep Clone uses Context Service to retrieve and map data between Sales Agreements and its child entities during the cloning process. It includes an Out-Of-The-Box (OOTB) context definition and mapping.")

## Account Manager

End users, such as Account Managers, can [use Deep Clone](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_use_deep_clone.htm&release=264.0.0&type=5 "Create renewals quickly and accurately by cloning key details from the original Sales Agreement, including products, pricing, schedules, and related data. Reduce manual effort, ensure data consistency, minimize errors, and improve efficiency for your sales team.") to quickly duplicate an existing Sales Agreement with all relevant data.