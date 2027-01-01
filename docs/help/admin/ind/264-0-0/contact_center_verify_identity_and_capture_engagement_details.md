---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7856de6e2b5d321fc0ce577ed7b2950243979319e6b6d907b5e6d572287592b8
title: Verify the Member’s Identity and Capture Engagement Details in the Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/contact_center_verify_identity_and_capture_engagement_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.contact_center_verify_identity_and_capture_engagement_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d11d26e006e84d5748bd0ce687dbcb8521de8c63b44a94cbf374ddb94f1bfe92
description: When you accept a member’s call in the Contact Center, capture the reason for the call and validate the member’s identity.
products:
  - Health
release: "264"
---
# Verify the Member’s Identity and Capture Engagement Details in the Contact Center

When you accept a member’s call in the Contact Center, capture the reason for the call and validate the member’s identity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76538e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76538e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76538e66 ">Manage Contact Center for Health Cloud</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and click **Contact Center**.
2. From the navigation menu, click **Engagement Interactions**.
3. Go to the Identity Verification tab.
    
    ![Engagement Interaction path settings, and Identity Verification section in Engagement Interaction tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/identity_verification_end_user_path.png)
4. Select a reason for the interaction.
5. Select who the interaction is about.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you select Someone Else, enter keywords to search for the user, then click Next. Choose the user from search results and click Next.
6. Verify the account name and number with the caller. Then, click ![Tick mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/tick_contact_center.png) next to the account name and account number.
7. Under Additional Verification Information, verify either the phone number or the postal code.
    
    After you verify the member’s identity, you automatically view the member’s details in the Contact Center.

#### See Also

- [_Salesforce Help_: Identity Verification and Engagement Details in the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_identity_verification_and_engagement_details.htm&type=5&language=en_US)