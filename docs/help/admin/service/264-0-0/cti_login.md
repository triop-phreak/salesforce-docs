---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df77500dafc1bf629adc8dc4cb457a91024b6f058cbd103ae8a7a4f35011c4c3
title: Log In to the Softphone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0542070a67bc5a884d652ea295ab2fcc15276ac255633f74d56cde3507079cc0
description: Salesforce CRM Call Center requires you to first log in to Salesforce and then to log in separately to your organization's phone system. The phone system login is in the sidebar and only appears if you are assigned to a call center in Salesforce. If a phone system login does not appear, contact your administrator.
products:
  - Service Cloud
release: "264"
---
# Log In to the Softphone

Salesforce CRM Call Center requires you to first log in to Salesforce and then to log in separately to your organization's phone system. The phone system login is in the sidebar and only appears if you are assigned to a call center in Salesforce. If a phone system login does not appear, contact your administrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40367e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40367e55 ">To log in to Salesforce CRM Call Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40367e55 ">Member of a call center</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

Depending on the phone system that your organization uses, the login prompts you to enter your user ID, password, and other credentials. When you have entered these values, click **Log In** to complete the connection to your phone system.

To automatically log in to your phone system without having to click the **Log In** button:

1. From your personal settings, enter Softphone in the Quick Find box, then select **My Softphone Settings**.
2. Select Automatically log in to your call center when logging into Salesforce. When you have logged in to your phone system, Salesforce remembers your login information and automatically makes a connection to your phone system whenever you log in to Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note If you explicitly log out of the phone system at any time while you are logged in to Salesforce, automatic login is turned off for the remainder of your Salesforce session. To re-enable automatic log in, log out of Salesforce and then log back in.

After logging in to a phone system, your call center state is automatically set to Not Ready for Calls. If you want to receive calls, you must change your call center state to Ready for Calls.

#### See Also

- [Get to Know Your Softphone Features](https://help.salesforce.com/s/articleView?id=service.cti_using.htm&release=264.0.0&type=5 "The Salesforce CRM Call Center softphone appears in the left sidebar of your Salesforce window or in the footer of the Salesforce console.")