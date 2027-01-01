---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d13b69116c5bd15b12ca097314862569e3b6ee425891efb6d46eec3e40d92512
title: Considerations and Limitations for Interest Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_considerations_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 312b83acad668a08f3efd9342bdb5ce54a73bb064fa3d8945d2a8b67e7cab0bf
description: When setting up and working with Interest Tags, be aware of these considerations and limitations.
products:
  - Manufacturing
release: "264"
---
# Considerations and Limitations for Interest Tags

When setting up and working with Interest Tags, be aware of these considerations and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">View product and edition availability</a></td></tr></tbody></table>

- If you use interest tags, we recommend not using topics to avoid confusion when assigning interest tags to records.
- You don’t need to enable Chatter to enable Topics.
- You can’t add custom actions to the Interest Tags page layout.
- You can’t add additional fields to the Interest Tags object.
- We suggest keeping interest tags to three words or less for readability and usability.
- You can have more than one level 1 Tag Category.
- A single record can have up to 100 interest tags assigned.
- An interest tag can have up to 99 characters.
- Deleting an interest tag deletes the record and all tag assignments to records.
- The Interest Tags object doesn’t appear in Object Manager because it’s a virtual object built on the Topic object.
- Only record types of categories that the user has been granted access to appear in the interest tag record component.
- The custom report type for interest tags doesn't support polymorphic fields. In the report, you can include only the KeyPrefix and Name fields for the objects.
- You can create a maximum of 200 interest tags and tag assignments per Connect API call.