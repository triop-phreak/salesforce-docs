---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f90abd60511774e2e6f847eba9410ef54deda4b618ece0f415ab417f4eee4c4e
title: "Entitlements: Terms to Know"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6fb119eea97114cca8f53de661b26170f27a0fa876d83e14c1a497fdedf638b
description: Learn useful terms related to entitlement features in Salesforce.
products:
  - Service Cloud
release: "264"
---
# Entitlements: Terms to Know

Learn useful terms related to entitlement features in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Entitlement

A unit of customer support in Salesforce, such as “phone support” or “web support.” It’s typically used to represent terms in warranties. You can associate entitlement with accounts, assets, contacts, and service contracts. View entitlements from the Entitlements tab or the Entitlements related list on accounts, assets, contacts, and service contracts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In Lightning Experience, the Entitlements related list isn’t available on Contacts.

Entitlement Contact

Contacts who are entitled to customer support—for example, a named caller. The Contacts related list on an entitlement shows which contacts are eligible for that entitlement. You can remove or add contacts directly from the related list, or by updating the contact record itself. Your business may not allow you to provide support to customers unless they are a contact on the entitlement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- Contacts on an account don’t automatically inherit the account’s entitlements. Depending on your business processes, you may need to create a separate entitlement for each contact on an account. You can also set up an Apex trigger that automatically assigns an entitlement to a contact when you create the contact.
- Entitlement contacts don’t have page layouts, search layouts, buttons, links, or record types.
- The same visibility and sharing settings that apply to the parent account apply to contacts. Associating a contact with an entitlement doesn’t share the entitlement record with the contact or the related experience user.

Entitlement Template

Predefined terms of customer support that can be quickly added to products in Salesforce. For example, you can create entitlement templates for phone or web support so users can easily add entitlements to products purchased by customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In Lightning Experience, the contact related list isn’t available on Entitlements.

Entitlement Management

A collection of Salesforce features that help you provide the correct service levels to your customers. It includes:

- _Entitlements,_ which let support reps determine whether a customer is eligible for support.
- _Entitlement processes,_ which are timelines that include all the steps that your support team must complete to resolve support records like cases or work orders.
- _Service contracts,_ which let you represent different kinds of customer support agreements like warranties, subscriptions, or maintenance agreements. You can restrict service contracts to cover specific products.
- _Experience access to entitlements,_ which lets experience users view entitlements and service contracts and create support records from them.
- _Reporting on entitlement management,_ which lets you track the way entitlements are used in your Salesforce org and whether service contract terms are being met.

Depending on your business needs, you may decide to use all of these features or just a few of them.

Service Contract

A customer support agreement between you and your customers. Service contracts in Salesforce can represent warranties, subscriptions, service level agreements (SLAs), and other types of customer support. View service contracts in the Service Contracts tab or on the Service Contracts related list on accounts and contacts.

Contract Line Item

Specific products covered by a service contract. View contract line items in the Contract Line Items related list on service contracts (not contracts!). You can only use contract line items if your org uses products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Schedules aren’t available for contract line items, and experience users can’t access them.

Entitlement Process

A timeline that includes all the steps (milestones) that support reps must complete to resolve a support record. Each process includes the logic needed to determine how to enforce the correct service level for your customers. Entitlement processes come in two types: Case and Work Order.

Not all entitlements need processes. For example, a simple entitlement might just state that a customer is eligible for phone support 24/7. If you need to add time-dependent steps or service levels to that definition—for example, if you want a supervisor to be notified by email when a customer’s case goes unresolved for two hours—you need an entitlement process.

Milestone

A required step in your entitlement process. Milestones are metrics that represent service levels to provide to each of your customers. Examples of milestones include First Response and Resolution Time on cases.

Milestone Action

A time-dependent workflow action that occurs on a milestone in an entitlement process. For example, you might add the following actions to a milestone:

- Send an email alert to certain users one hour before a first response milestone is scheduled to expire
- Update certain fields on a case one minute after a first response is completed

There are three types of milestone actions:

- _Success actions_ are triggered when a milestone is completed
- _Warning actions_ are triggered when a milestone is about to be violated
- _Violation actions_ are triggered when a milestone is violated

You can automate tasks, email alerts, field updates, and outbound messages for each action type.

#### See Also

- [Entitlements](https://help.salesforce.com/s/articleView?id=service.entitlements_overview.htm&release=264.0.0&type=5 "Entitlements are units of customer support in Salesforce, such as “phone support” or “web support.” They’re typically used to represent terms in service agreements.")