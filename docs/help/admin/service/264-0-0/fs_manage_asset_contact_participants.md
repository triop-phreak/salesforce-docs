---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ccb18c2bdd6c4e107f22abf23d0b027d860dc9d5bfed26008460bf27358b7f9
title: Associate an Asset with Its Related Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_manage_asset_contact_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_manage_asset_contact_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 829d4f8a9168a23874d6afe8ccdd457c778a3ab7d455fef6398bd204f62eb911
description: Create Asset Contact Participant records to track all the contact associated with an asset in the asset’s lifecycle. For example, associate an asset with the technician who repaired it, with the finance manager who facilitated its sale, and with the sales executive who sold it. An asset can have multiple contact participants.
products:
  - Field Service
release: "264"
---
# Associate an Asset with Its Related Contacts

Create Asset Contact Participant records to track all the contact associated with an asset in the asset’s lifecycle. For example, associate an asset with the technician who repaired it, with the finance manager who facilitated its sale, and with the sales executive who sold it. An asset can have multiple contact participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The admin can add picklist values for the Stakeholder Role field on the Asset Account Participant object in Object Manager.

1. From the App Launcher, find and select **Asset Contact Participants**.
2. Click **New**.
3. Enter a name for the participant.
4. Search for and select the contact to be linked with the asset.
5. For Stakeholder Role, select the role of the contact linked with the asset, such as technician, owner, or finance manager.
6. Search for and select an asset.
7. Select **Active**.
8. Select a start date and effective end date for the association between the asset and the account.
9. For Usage Type, select **Field Service Lightning**.
10. Save your changes.