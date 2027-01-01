---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e69541f19aee1e3dd77e3f59f1b0d0c12f372a2b9dd25f23c64f45237fae068
title: Considerations for Document Linking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/anywhere_doc_linking_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.anywhere_doc_linking_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7967d8596e301b1089e563013431155430eceed655c16687a353a33b7083d62
description: As you link your documents to Salesforce records, keep in mind these considerations.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Considerations for Document Linking

As you link your documents to Salesforce records, keep in mind these considerations.

## Connected Salesforce Orgs

A user can see ![blue Salesforce Actions cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/anywhere_blue_salesforce_actions_icon.png) and link a document only if they connected their Salesforce org to Quip.

- From the user profile in Quip, click **Salesforce**.
- Click **Connect** and log in to Salesforce.

## Document Access

- Only users with Full Access to a document can link it to a record from Quip.
- Only users with Edit Access or Full Access to a document can open the Share window and see its linked records.
- Only users with Edit Access or Full Access to a document can see ![blue Salesforce Actions cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/anywhere_blue_salesforce_actions_icon.png) and the document’s linked records.
- A user with less than Full Access to a document can link it to a record from the Quip Associated Documents component in Lightning Experience.
    - Users who can view a document can copy its URL, go to a record in Lightning Experience, and link it to the record via the Quip Associated Documents component.
    - If the user who linked the document via the Quip Associated Documents component has less than Edit Access, they can’t see ![blue Salesforce Actions cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/anywhere_blue_salesforce_actions_icon.png) or the linked record from the document.

## Record Access

Users can see only the linked records in Quip that they have access to in Salesforce. If User A with Full Access to a document links it to a record that User B doesn’t have access to, User B doesn’t see the linked record. This is true even if User B is the document creator.

## Object Types

- You can’t link a document to a User record, like a Contact.
- You can’t link to a [Chatter group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroup.htm), [content library](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentworkspace.htm), [Exerience Cloud site](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_network.htm), or [Organization](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_organization.htm) object.

## Synced Sharing

- Synced Sharing is only enabled for a linked document if the user who links it has Full Access to it.
- Because document linking isn’t supported for User records, Synced Sharing for User records also isn’t supported.

## Remove Record Link

You can’t remove the record link from the document in Quip. To remove it, open the document in Salesforce, and remove it from the record via the Quip Associated Documents component or the Files component.