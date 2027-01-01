---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d739c7e40ee80e1e29ec9364573c05d074b32b2b3dd2a31feff3256f4543b367
title: Skills Customization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_skills_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_skills_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47d4c11c12eabe753ee349160a895590e50af3d5a8a9892d018b48bb6d891d34
description: You can change object permissions for the skill and endorsement objects to suit the needs of your organization.
products:
  - Sales Cloud
release: "264"
---
# Skills Customization

You can change object permissions for the skill and endorsement objects to suit the needs of your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;" id="workcom_skills_customization__d395e36"><a name="workcom_skills_customization__d395e36"><!-- --></a><strong>WDC</strong> is available for existing WDC customers in <strong>Professional
                Edition</strong>, <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited
                Edition</strong>, and <strong>Developer Edition</strong>.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Spring ’22, WDC isn’t available to new Salesforce customers. For existing customers, WDC features and records from Badges, Skills, and Thanks aren’t affected and will remain available in the application beyond Spring ’22. WDC Goals, Coaching, Feedback, Performance, and Rewards features won’t appear in the application anymore, and records created previously will no longer be accessible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note On May 1, 2020, we rebranded this suite. It's now called WDC.

Customize the skill and endorsement objects in the same way you edit other objects. This includes adding custom fields, modifying page layouts, and adding triggers, workflow, and validation rules. You can also customize the hovers that appear on skills, so that you expose specific standard and custom fields.

![Skills on the profile page with a custom skill hover displayed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/profile_skills_hover.png)

Administrators can change object permissions for the skill and endorsement objects to suit the needs of their organization. For example, you can configure object settings so users can’t create skills, and only skills created by an administrator can be assigned to others. By default, supported user profiles have the ability to see, create, edit, and remove skills, and administrators have “Modify All Data” and “View All Data” permissions.

Additionally, administrators can change some skills settings on the WDC Settings page. From Setup, enter WDC Settings in the Quick Find box, then select **WDC Settings**.

 
| WDC Setting | What It Does |
| --- | --- |
| Edit Skills and Endorsements via record detail pages | Disables inline editing of skills and endorsements on Chatter profiles. Recommended if you have customized these objects with custom required fields. Don’t enable this setting if you want to use skills in Chatter profiles. |
| Generate feed posts when users add a new skill | Automatically creates a Chatter feed post when a user adds a new skill to a profile. |
| Enable Suggested Skills | Automatically suggests skills based on users’ Chatter topics. |

You can also install a package with additional reports and dashboards for thanks and skills features:

- [Thanks and Skills Reports and Dashboards (Production Package)](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tA0000000WXnP)
- [Thanks and Skills Reports and Dashboards (Sandbox Package)](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tA0000000WXnP)

#### See Also

- [Skills Overview](https://help.salesforce.com/s/articleView?id=sales.collab_skills.htm&release=264.0.0&type=5 "Skills allow users to share information about their professional expertise. With skills, users can discover, collaborate with, and endorse others based on their knowledge.")
- [Skills Limitations](https://help.salesforce.com/s/articleView?id=sales.workcom_skills_limitations.htm&release=264.0.0&type=5 "Skills and endorsements have special behaviors and limitations.")
- [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)
- [Viewing and Editing Object Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US)