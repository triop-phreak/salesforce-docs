---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 077dfdaf1334e348cf2f8abe1328817fe8561330616753eaf92e9124d19363f7
title: Enable Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_enabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_enabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f8553ab91472614a172d6d6a2db2a82b03ebdc38e1edd6f8426366672015b92
description: From Salesforce to Salesforce Settings in Setup, you can easily enable Salesforce to Salesforce. After enabling Salesforce to Salesforce, you can’t disable it. However, you can control which data you share and with whom you share it.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Salesforce to Salesforce

From Salesforce to Salesforce Settings in Setup, you can easily enable Salesforce to Salesforce. After enabling Salesforce to Salesforce, you can’t disable it. However, you can control which data you share and with whom you share it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63389e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63389e81 ">To enable Salesforce to Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63389e81 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Switch to Salesforce Classic before enabling Salesforce to Salesforce. If you’re using Lightning Experience, click your profile picture and select **Switch to Salesforce Classic.**

1. From Setup, enter Salesforce to Salesforce Settings in the Quick Find box, then select **Salesforce to Salesforce Settings**.
2. Click **Edit**.
3. Select Enable.
4. Click **Save**.

You’re responsible for ensuring that appropriate contractual or other legal arrangements are in place between you and your connected organizations. By enabling Salesforce to Salesforce, you agree to allow Salesforce to process updates to information in your organization that is shared with other organizations.

When you enable Salesforce to Salesforce, a new user named “Connection User” is created. This user doesn’t count towards the number of used licenses for your organization, and isn’t included in any user management view. When your business partner updates a shared record, the Last Modified By field on the record in your organization displays Connection User, allowing you to easily track all changes made by your business partners. The Connection User is automatically assigned to the Partner Network profile. The Partner Network profile can’t be modified and isn’t included in any profile management view.

#### See Also

- [Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_intro.htm&release=264.0.0&type=5 "Salesforce to Salesforce makes it easy for businesses using Salesforce to share records and get updated data on shared records. For example, you can share lead and opportunity data with partners. Salesforce to Salesforce lets your business partners easily integrate your data with their Salesforce records. You can see all of your sharing activity, manage your entire pipeline, share data across multi-tiered partnerships, and integrate your business processes with updates received from your partners using workflow and assignment rules.")
- [Guidelines for Using Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_tips.htm&release=264.0.0&type=5 "Review some guidelines for using Salesforce to Salesforce.")
- [Find Out if Your Businesses Partners Use Salesforce](https://help.salesforce.com/s/articleView?id=sales.partner_survey_ask.htm&release=264.0.0&type=5 "With Salesforce to Salesforce, businesses that use Salesforce can share records and get updated data. After you enable and configure Salesforce to Salesforce, you can email your business partners a survey that asks if they use Salesforce. Survey responses are recorded in contact and account records. Then, using Salesforce to Salesforce, you can easily connect with organizations that use Salesforce and begin sharing data.")