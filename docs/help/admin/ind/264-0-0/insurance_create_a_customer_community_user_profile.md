---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b193bd6c1508c70ee4360578007d02fcfb51565c993c304f523d29501e83343
title: Create a Customer Community User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_customer_community_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_customer_community_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10fa61bc98ec84485a305ceeb40d215f2e2b7366019f36ae9ea8d5a66a937483
description: To control access to Insurance features, create a profile for portal users with the appropriate permissions by cloning a community user profile.
products:
  - Insurance
release: "264"
---
# Create a Customer Community User Profile

To control access to Insurance features, create a profile for portal users with the appropriate permissions by cloning a community user profile.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the user profile that maps to your customer community license, click **Clone**. If your community license is Customer Community Plus, select either Customer Community Plus User or Customer Community Plus Login User as the user profile.
3. Enter a name for the cloned profile, for example Insurance Customer Community Plus Login User, and then save your changes.