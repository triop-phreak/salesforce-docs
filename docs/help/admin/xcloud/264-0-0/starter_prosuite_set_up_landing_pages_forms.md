---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf677a75bae842e3183c8a57b5dea53cb107f609aa28952c19d36fa6e868067
title: Set Up Landing Pages and Forms in Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_set_up_landing_pages_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_landing_pages_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bd06e718180a56cdde569dbaab63b04854da7db1d6be1648c27b91f166b2743
description: Get users ready to build engaging web pages and forms.
products:
  - Cross Cloud
release: "264"
---
# Set Up Landing Pages and Forms in Starter and Pro Suite

Get users ready to build engaging web pages and forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1202e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1202e59 ">To edit user permissions, add contributors to a site or workspace, and create and
              publish a form that uses data source fields:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1202e59 ">
              <p>View Setup and Configuration </p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Other
                permissions. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_permissions.htm&amp;release=264.0.0&amp;type=5" title="Take the guesswork out of user management with standard permission set groups in Salesforce Suites. Learn what permissions are granted automatically to users with the System Administrator profile so you can handle setup tasks with confidence.">User Permissions in Salesforce Suites</a></p>
            </td>
          </tr>
        </tbody>
      </table>

1. Add the banner integration to your landing pages site.
    1. From Advanced Setup, in the Quick Find box, enter All Sites, and select **All Sites** under Digital Experiences.
    2. Next to Marketing Landing Pages, select **Builder.**
        
        Landing pages in Starter and Pro Suite are served by the Digital Experiences Sites framework. This site operates behind the scenes. Don’t add content to it.
    3. Click **Settings** and select **Integrations**.
        
        ![Builder icons show Settings expanded on hover.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/integration_settings_icon.png)
    4. On the Data Cloud tile, click **Add to Site**.
    5. Find the Data Cloud Web Tracking Consent Banner integration, click **Add to Site**, and enable it.
2. Make sure users are assigned one of the standard permission set groups.
    
    If you’re in Starter, all users who are assigned permissions from the Quick Settings menu automatically get the General Users permission set group.
    
    1. From Quick Settings, select **Users**.
    2. Assign the General User permission set group to users to grant access to all features and functionality. Assign the Marketing User permission set group to grant access to only marketing features and functionality.
3. If you create content in additional workspaces in the Marketing app, assign users a workspace contributor role so they can create pages and forms.
    
    In Starter and Pro Suite, all users who are assigned the General User or Marketing User permission set group automatically get Content Manager role access in the default workspace. See [Add Workspace Contributors](https://help.salesforce.com/articleView?id=mktg.mktg_admin_setup_contributors_workspace.htm&type=5&language=en_US).
4. From Advanced Setup, assign users a site contributor role so they can preview landing pages.
    
    See [Add Site Contributors](https://help.salesforce.com/articleView?id=mktg.mktg_admin_setup_contributors_site.htm&type=5&language=en_US).
5. Install the [Landing Pages and Forms Analytics package](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t1Q000001MpYO) for all users so they can access activity data.

reCAPTCHA isn’t available in Salesforce Foundations, Starter, or Pro Suite. It requires Marketing Cloud Next Growth Edition or Advanced Edition. The Google reCAPTCHA v2 integration appears only in orgs that have the MContentFormsRecaptcha permission, which Growth Edition and Advanced Edition provide.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_warning.png)

Warning We recommend that you include your privacy policy information in your landing pages or forms. You’re responsible for complying with privacy laws and regulations applicable to your business.

In addition to using forms on your internal landing pages site, you can also take advantage of the same end-to-end experience to build, design, test, preview, deploy, and report on forms being used on your own hosted web pages. To get started, navigate to Setup, and, in the Quick Find box, enter and select **Landing Pages and Embedded Forms**. There, you’ll find everything you need to [Embed a Form on an External Site](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_external_embed.htm&type=5&language=en_US).

#### See Also

- [Create a Landing Page](https://help.salesforce.com/articleView?id=mktg.mktg_content_lp_create.htm&type=5&language=en_US)
- [Create and Publish a Form](https://help.salesforce.com/articleView?id=mktg.mktg_content_form_create.htm&type=5&language=en_US)
- [Forms on External Sites](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_external.htm&language=en_US)
- [Prepare to Use Forms on an External Site](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_external_prep.htm&language=en_US)