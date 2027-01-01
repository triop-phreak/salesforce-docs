---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718b0ded87a4d5f5962c0ba9cc6199ae61095dc26195276b61e0ea8c9b1f30fe
title: Collect More Information on the Experience Builder Self-Registration Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_collect_additional_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_collect_additional_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c5e58f5291fd92ffb24bd2eada56adcb2a73407edbc313ea142a9ec5bafebd6
description: When users register, you often want to ask them for more than just basic information. If you're using the Experience Builder self-registration page, you can easily add fields to collect additional information.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Collect More Information on the Experience Builder Self-Registration Page

When users register, you often want to ask them for more than just basic information. If you're using the Experience Builder self-registration page, you can easily add fields to collect additional information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note For even more control over the user information that you collect, disable the standard self-registration component and create a custom Apex controller.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. From the Object Manager, in the Quick Find box, enter **User**, and then select **User**.
3. Select **Field Sets**.
4. Click **New**. Enter a name for field set.
5. For Where is this used?, enter registration field set.
6. Save the field set.
7. In the Field Set Properties, drag fields into the In the Field Set box and save the changes. This example shows the Title field (1) being dragged into the field set box (2) and saved (3).
    
    ![Field set properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/xid_reg_field_set.png)
8. . From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**,
9. Next to your site, click **Builder**.
    
    You're directed to Experience Builder.
10. In Experience Builder, select **Home**, and then select **Login | Register**.
11. Select ![Page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/xid_page_icon.png), and then select **Self Registration**.
12. On the right, scroll to Extra Fields Field Set Name, and enter the name of the field set you created.
    
    The page reloads and displays the fields you added to the field set. In this example, it displays the Title field.
    
    ![Self-registration with title field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/xid_registration_with_title_field.png)
13. To save your changes, click **Publish**.