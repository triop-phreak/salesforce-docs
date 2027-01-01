---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c64fae6cdc40b996468bc41112a209641eab106b6a67674087df2b2b1f8ffca
title: Manage Medical Insight Sharing and Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1771591487cd358ba0c54d8f807c26d29427a10037bfc589eaace75ab97590b8
description: Use a combination of automated territory-based sharing and platform-level customizations to foster local collaboration, ensure compliance, and provide leadership with the appropriate level of visibility using Medical Insights.
products:
  - Life Sciences
release: "264"
---
# Manage Medical Insight Sharing and Visibility

Use a combination of automated territory-based sharing and platform-level customizations to foster local collaboration, ensure compliance, and provide leadership with the appropriate level of visibility using Medical Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209470e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209470e68 ">To get your org ready for medical insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209470e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Automated Territory Collaboration

When turned on, the MedicalInsightSharingHandler trigger handler automatically shares every new insight with other users who have the same territory and profile as the record creator. For example, when a medical science liaison logs an insight, teammates covering the same territory instantly receive read access to that record, without manual sharing.

However, this capability is point-in-time, meaning sharing only happens when the insight is first created. If a user is reassigned to a different territory, Salesforce doesn't retroactively adjust their previous access. Their access to insights created before the reassignment remains unchanged, and they don't automatically gain access to historical insights in their new territory. A manual realignment or batch job update is required to address this.

To configure sharing settings that are specific to your organization's requirements, turn off the MedicalInsightSharingHandler trigger handler. For more information, see [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").

## Extend Visibility with Public Groups

While the automated handler handles local, peer-to-peer collaboration, you can use standard Salesforce platform capabilities, such as Public Groups, to customize visibility for cross-functional teams, leadership, or restricted data. To create a public group, see[Public and Personal Groups](https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Define members by Role or Role and Subordinates rather than adding individual users. This ensures the group stays current as your organization grows or changes, eliminating ongoing manual user management.

## Common Customization Scenarios

After your Public Groups are set up, use [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US) to apply the right level of access for each scenario:

- Leadership visibility: Create a Regional Medical Directors public group. Configure a Sharing Rule for read-only access to all insights in their regions. This visibility gives leadership a consolidated view of emerging trends and signals across territories without allowing edit permissions.
- Sensitive topic restriction: For topics requiring restricted visibility, such as Off-Label discussions or highly sensitive clinical trials, restrict access at the Subject record level, not the insight level. This approach ensures only authorized users see sensitive-tagged insights. For details, see Configure Subjects for Medical Insights.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Public Groups and Sharing Rules give you precise control over who sees what across your org. Use them together to enforce your organization's data governance principles and compliance requirements without compromising collaboration.

#### See Also

- [_Salesforce Help:_ Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&language=en_US)