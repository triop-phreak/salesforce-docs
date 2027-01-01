---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43ecd92d645496bf3349290aa80c1080e6c6f2b566c8e4b393bb43a7b0a84665
title: Design Your Login Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/trialforce_login_branding_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.trialforce_login_branding_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea204a9b807d9087444a6e79da4b12150ef37a1e63d1f985239bcfda626a9df
description: Use the Login Branding Editor to design your login pages.
products:
  - Salesforce Platform
release: "264"
---
# Design Your Login Pages

Use the Login Branding Editor to design your login pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d432e64">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d432e64 ">To manage Trialforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d432e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Log into your Trialforce Management Organization.
2. From Setup, enter Login Site in the Quick Find box, then select **Login Site**.
3. At the top of the editor, click the tab for the login page size: **Desktop** or **Mobile**.
4. In the left pane, expand the Page Header node and click **Select File** to choose your company logo for each size screen your app supports.
5. Expand the Page Content node and paste the URL of the trial sign-up link into the **Trial Sign-Up Link** | **Use custom link** field. This is the link your prospects will click to request a free trial on your website. Typically, ISVs create a separate sign-up page for this purpose.
6. Provide URLs for the right and bottom of the page. If you leave these fields blank, the frames default to the ones used on the Salesforce login page.
7. Expand the page footer and provide your company name and font color.
8. Expand the page background node and provide a background image and color.
9. At the top of the page click **Save and Close**.
10. On the Branded Login Site page, click **Preview** for the size of the page you want to see. Make sure your login page appears correct for each login page your app supports.