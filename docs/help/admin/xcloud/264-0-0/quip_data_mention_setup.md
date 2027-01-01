---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64eafdf98115542fb55458bf4c90b50f06fb9a26d3de1a49cb6ecbc39523c872
title: Set Up Salesforce Data Mentions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_data_mention_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_data_mention_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ca6485217e73dd872b5ac646b670e73dfbf7451d45e9b1ddc3a8bd0e06e3dcd
description: Let users @mention Salesforce data in documents in line without manually refreshing it.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Data Mentions

Let users @mention Salesforce data in documents in line without manually refreshing it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43899e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43899e52 ">To edit Salesforce Data Mentions permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43899e52 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

Salesforce Data Mentions are installed by default for all Salesforce orgs with connected Quip sites. With the Winter ’21 Salesforce release, all new and existing Salesforce orgs connected to Quip are assigned the Quip Integration Access user permission. The user permission allows Quip to automatically refresh data mentions with the latest Salesforce data and isn’t assigned to individual users.

By default, the Quip Integration Access user has Read and View All Records permissions on Salesforce objects. The Quip Integration Access user permission doesn’t control which users can use Salesforce Data Mentions. It controls only the objects that users can automatically refresh.

Automatic refreshing of Salesforce data works only if the Salesforce org is connected to Quip by a Salesforce admin from the Quip setup page in Salesforce. Salesforce orgs connected to Quip by users aren’t assigned the Allow Quip Integration Object Access permission set and don’t automatically refresh with the latest Salesforce data.

To customize which objects can be automatically refreshed or to revoke object access, edit the object settings for the Allow Quip Integration Object Access permission set.

1. From Setup, in the Quick Find box, enter Permission Sets, then select **Permission Sets**.
2. Select **Allow Quip Integration Object Access**, then **Object Settings**.
3. To change which objects can be automatically refreshed with the latest data, select the object, and click **Edit**.

After your users connect their Salesforce accounts to Quip, they can add Salesforce data mentions to their documents.

## Turn Off Salesforce Data Mentions

To turn off Salesforce Data Mentions, disconnect your Salesforce org from Quip. Disconnecting your Salesforce orgs from Quip turns off all Salesforce integration features in Quip.

1. Go to [https://admin.quip.com](https://admin.quip.com)
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. Turn on **Control Access to Your Salesforce Orgs**.
5. To disconnect an org, click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/action_list_item_dropdown.png) next to the org that you want to disconnect, and click **Remove Org**.