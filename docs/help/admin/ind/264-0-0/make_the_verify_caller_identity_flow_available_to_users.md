---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8dbd64f160f0440e36b92fffe4d8ab4d522baf978bfef1cf7544aa64b8d29fe
title: Make the Verify Caller Identity Flow Available to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/make_the_verify_caller_identity_flow_available_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.make_the_verify_caller_identity_flow_available_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc7ab2d478ecc5a4eecfefa7c9e0aedcfd04b70d24b8741133288f09583b8ca5
description: To enable users to use the identity verification process, embed the flow in the utility bar of your Lightning app or add the flow to a Lightning record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Make the Verify Caller Identity Flow Available to Users

To enable users to use the identity verification process, embed the flow in the utility bar of your Lightning app or add the flow to a Lightning record page.

1. To embed the flow in the utility bar of a Lightning App:
    
    1. From Setup, in the Quick Find box, enter App Manager, and select **App Manager**.
    2. Edit the app to which you want to add the flow component.
    3. In the Lightning App Builder, select **Utility Items (Desktop Only)**.
    4. Click **Add Utility Item** and select **Flow**.
    5. Enter a label for the flow, select the relevant flow in the Flow field, and click **Save**.
    
    ![image of the identity verification flow launched from the utility bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/verification_flow_in_utility_bar.png)
2. To add the flow to a Lightning record page:
    
    1. In the Identity Verification admin setup assistant, click **Add Flow**.
    2. From the Setup menu on the record page, select **Edit Page**.
    3. Drop the **Flow** component on the desired area on the page.
    4. Select the relevant flow in the Flow field.
    5. Save and activate your changes.
    
    ![image of the identity verification flow added to a lightning record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/flow_in_record_page.png)