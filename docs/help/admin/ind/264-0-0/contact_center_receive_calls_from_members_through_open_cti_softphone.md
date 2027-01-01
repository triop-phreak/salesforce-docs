---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6355450cf5e28fb37db7fe4a80e12d9d246fa99b983e51a6f6c73e12ba84429f
title: Receive Calls from Members Through Open CTI Softphone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/contact_center_receive_calls_from_members_through_open_cti_softphone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.contact_center_receive_calls_from_members_through_open_cti_softphone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05405680bb784e7b335552288b8ba2db039b5b4f812d3def360a5a650ccd5fea
description: Open Computer Telephony Integration (CTI) incorporates a telephony system with Salesforce, allowing you to easily answer members’ calls from your contact center.
products:
  - Health
release: "264"
---
# Receive Calls from Members Through Open CTI Softphone

Open Computer Telephony Integration (CTI) incorporates a telephony system with Salesforce, allowing you to easily answer members’ calls from your contact center.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53628e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53628e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53628e66 ">Manage Contact Center for Health Cloud </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Service Cloud orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

1. From the App Launcher, find and click **Contact Center**.
2. On the left-hand side of the console, on the bottom, click ![Phone](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/phone_contact_center.png). Enter your credentials and log in.
3. To receive the member’s call, click **Accept**.
    
    The Engagement Interaction record with the Identity Verification flow opens.
4. Verify the member’s identity and capture the reason for the call.
5. Click **End**.

#### See Also

- [_Salesforce Help_: Open CTI for the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_open_cti_softphone.htm&type=5&language=en_US)