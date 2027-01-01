---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d41f1fe590e9c949415ba6900068ce8772769359ef0ea100208fd194bf8d77c
title: Guidelines for Working with Entitlements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4094372653b1ad145a5eb27d56b6d0350b982813ce33fb8c0f30abb702e81da
description: Entitlements in Salesforce specify whether a customer is entitled to customer support. Learn how to perform common actions on entitlements.
products:
  - Service Cloud
release: "264"
---
# Guidelines for Working with Entitlements

Entitlements in Salesforce specify whether a customer is entitled to customer support. Learn how to perform common actions on entitlements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Viewing Entitlements

You can view entitlements on the Entitlements tab or the Entitlements related list on:

- Accounts
- Assets
- Contacts
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note In Lightning Experience, the Entitlements related list isn’t available on Contacts.
- Service contracts

To view entitlements that are associated with a particular account, contact, asset, or service contract, go to the Entitlements related list on the record.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Depending on how your Salesforce admin set up entitlements, your console app can include the Entitlements tab. In the console, you can view and edit entitlements and their associated records in one place.

Creating Entitlements

You can create and edit entitlements from the Entitlements tab or the Entitlements related list on accounts, assets, or service contracts.

Your business can have its own processes for how to link entitlements to customers in Salesforce. The simplest approach is to create an entitlement on the customer’s account via the Entitlements related list. Then, use the entitlement for every contact on the account. Keep in mind that when you create a contact on an account, the contact doesn’t automatically inherit an entitlement from the account. Your admin can set up automation that creates an entitlement for new contacts on an account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- You can add existing entitlements to contacts or products, but you can’t create entitlements from a contact or product record.
- Click **Clone** on an entitlement to quickly create an entitlement from an existing one.

Deleting Entitlements

You can delete entitlements on the entitlement’s detail page, the Entitlements related list, or the Entitlements tab. Deleting an entitlement moves it to the Recycle Bin. Any notes, attachments, or activities associated with the entitlement are also deleted. If you undelete the entitlement, the associated items are undeleted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- You can’t delete an entitlement that’s associated with a case or work order.
- If a roll-up summary field has been added to the Contact object that counts related entitlement contacts, you can’t delete entitlements with contacts. To delete an entitlement with a contact in this scenario, either delete the related entitlement contact records first, or remove the roll-up summary field from the Contact object.

Sharing Entitlements

You can’t share entitlements. Entitlements use the same sharing model as the account they’re associated with. To update an entitlement, you need Read access on the parent account.

Associating a customer with an entitlement doesn’t share the entitlement with them. For customers to be able to see their entitlements, entitlements must be set up in your external experience.

#### See Also

- [Verify Entitlements](https://help.salesforce.com/s/articleView?id=service.entitlements_verifying.htm&release=264.0.0&type=5 "Each entitlement in Salesforce is associated with a specific account. Verify that a customer is entitled to customer support before you create or update a case or work order.")
- [Entitlements: Terms to Know](https://help.salesforce.com/s/articleView?id=service.entitlements_terms.htm&release=264.0.0&type=5 "Learn useful terms related to entitlement features in Salesforce.")
- [Entitlement Fields](https://help.salesforce.com/s/articleView?id=service.entitlements_fields.htm&release=264.0.0&type=5 "Entitlements have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")