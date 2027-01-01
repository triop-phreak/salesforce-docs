---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fbe04b58e536d1670eb1dd025e733d4066304d7e6088ea06f993857c9c0c7c9
title: Make the Discount Field Visible to Administrators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_make_the_discount_field_visible_to_administrators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_make_the_discount_field_visible_to_administrators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5b940b283048b550b264e5c93b131109acebd28d36deb29c793b7765e74ee80
description: To deploy Industries CPQ in LWC, you must make the Discount field on the Opportunity Product object visible to system administrators.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Make the Discount Field Visible to Administrators

To deploy Industries CPQ in LWC, you must make the Discount field on the Opportunity Product object visible to system administrators.

1. From Setup, open Object Manager.
2. From the objects list, open the Opportunity Product object (with the OpportunityLineItem API name).
    
    ![The Object Manager screen in Setup with the Opportunity Product highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_discount_field_oppty_obj.png)
3. Click **Fields & Relationships** for Opportunity Product.
    
    ![In the Opportunity Product screen, the Fields and Relationships view opened with the Discount field selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_discount_field_open.png)
4. Click the Discount field.
5. Click **View Field Accessibility**.
6. From the field accessibility list, select **Discount**.
7. For a system administrator profile, click **Hidden** in the Field Access column.
    
    ![The list of profiles for the Discount field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_discount_field_profile_view.png)
8. On the Access Settings page, select **Visible** for the profile, and click **Save**.
    
    The field is visible though it shows as Hidden for the profile.
    
    ![The Visible setting enabled for the system administrator profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_discount_field_set_visible.png)
9. For each system administrator profile, repeat steps 6 – 8.