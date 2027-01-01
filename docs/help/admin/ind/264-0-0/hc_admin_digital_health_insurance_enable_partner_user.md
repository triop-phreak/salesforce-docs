---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 588567ed15a3c19ab109b1b807dde95be36e2f9e9f3a0671d8719529b5872223
title: Enable a Broker Account and Create a Partner User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_enable_partner_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_enable_partner_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17d39922f64069cddd645b9a36e9157b835e217dbf8c492ee10c31c183f4de8
description: To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.
products:
  - Health
release: "264"
---
# Enable a Broker Account and Create a Partner User

To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d106854e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106854e64 ">To create a partner user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106854e64 ">
              <p>Manage External Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account**.
2. Open the broker account.
3. To make the account eligible for partner access, confirm that the account has at least one associated Contact.
4. To enable partner access for the account, click **Enable as Partner Account** from the action dropdown.
5. To create the partner user, open the contact for the broker, and then click **Enable as Partner User** from the action dropdown.
6. From Setup, in the Quick Find box, enter Users, and then select **Users**.
7. Select the partner user.
8. Assign the user profile, and make sure that User License is set to Partner.
    - For Digital Health Insurance, select DHI Partner User.
    - For Medicare Sales, select Medicare Sales Partner User.
9. Enter required information for the user, such as Email and Nickname.
10. Save your changes.

To allow the broker to access the site, provide the broker with the site URL and their login credentials.