---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ae6776b0cac846508976c3b060f79d535418e97ae197364a76e6379a8795160
title: Make the Verify Customer Identity V2 Flow Available to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/make_the_verify_customer_identity_flow_available_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.make_the_verify_customer_identity_flow_available_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60080323c9269e4e926c8064dc1531dbc55dee89be5b23019896b443aad0499a
description: To enable users to use the Verify Customer Identity V2 flow, create an Engagement Interaction Lightning record page and then add the flow to the Engagement Interaction Lightning record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Make the Verify Customer Identity V2 Flow Available to Users

To enable users to use the Verify Customer Identity V2 flow, create an Engagement Interaction Lightning record page and then add the flow to the Engagement Interaction Lightning record page.

1. From Setup Home, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. In Create a New Lightning Page, select **Record Page** and click **Next**.
4. Enter a label and select the **Engagement Interaction** object for the new Lightning record page.
    
    ![image of the create a new lightning page window displaying the label and the object fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/ise_id_verf_ei_lightning_page.png)
5. Click **Save**.
6. Select a page template and click **Finish**.
    
    The No Data for this Object window appears, which says that the selected object has no records. That’s fine. Engagement Interaction records are auto-created at runtime.
7. Read the message and then close the window.
8. Drop the Flow component on the page.
9. Select the relevant flow in the Flow field.
10. In the attributes panel, select **Pass record ID into this variable**.
    
    ![image of the attributes panel in the flow builder showing that the pass record id into this variable checkbox is selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/ise_id_verf_pass_record_id.png)
11. Save and activate your changes.
12. Close Flow Builder.