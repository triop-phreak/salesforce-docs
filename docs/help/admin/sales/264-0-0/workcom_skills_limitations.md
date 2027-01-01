---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf1a6d4f7e7ff7a7d016469b96e2c652066b98dc0ba3ed6f1d1e3e179e3266d3
title: Skills Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_skills_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_skills_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bcab0b878a58ecfff285bf4a9fa3696399c873e3695e0a81b85b2b883e03707
description: Skills and endorsements have special behaviors and limitations.
products:
  - Sales Cloud
release: "264"
---
# Skills Limitations

Skills and endorsements have special behaviors and limitations.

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
            <p style="margin-bottom:0;" id="workcom_skills_limitations__d427e36"><a name="workcom_skills_limitations__d427e36"><!-- --></a><strong>WDC</strong> is available for existing WDC customers in <strong>Professional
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note In the Spring ’21 release, Community Cloud was renamed to Experience Cloud. As part of this rebranding effort, you can expect changes for both tools and terminology.

Note the following restrictions:

- The Skills feature is not supported in Communities.
- Skill User and Endorsement records can only be deleted by the owner and users with the “Modify All Data” permission.
- To restore the users and endorsements associated with a deleted skill, retrieve the skill from the Recycle Bin. Creating a skill with the same name will not restore the prior associations.
- Users can only endorse others, not themselves. Users can’t be endorsed more than once by the same person on the same skill.
    
    Administrators can endorse users on behalf of other users through the API.
- Users can’t see the skills widget on a Chatter profile page unless Chatter is enabled.

#### See Also

- [Skills Overview](https://help.salesforce.com/s/articleView?id=sales.collab_skills.htm&release=264.0.0&type=5 "Skills allow users to share information about their professional expertise. With skills, users can discover, collaborate with, and endorse others based on their knowledge.")
- [Skills Customization](https://help.salesforce.com/s/articleView?id=sales.workcom_skills_customization.htm&release=264.0.0&type=5 "You can change object permissions for the skill and endorsement objects to suit the needs of your organization.")
- [Enable or Disable WDC Settings](https://help.salesforce.com/s/articleView?id=sales.workcom_settings_setup.htm&release=264.0.0&type=5 "On the WDC Settings page, you can enable and disable features like Thanks and Skills for your organization.")