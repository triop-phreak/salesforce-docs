---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00de1d5f8610a4f0e3a30f7968c782dae8d0c14e0857104fc824545894a598de
title: Configure Subjects for Medical Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_subjects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_subjects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b508cf62999192cc1176d3ce5c81ccaa4f36558a5f0e164d6aca867197e17abc
description: Organize and categorize your Medical Insights using Subjects (Tags). Build a stable hierarchy for your tags and ensure sensitive categories are shared securely across different user roles.
products:
  - Life Sciences
release: "264"
---
# Configure Subjects for Medical Insights

Organize and categorize your Medical Insights using Subjects (Tags). Build a stable hierarchy for your tags and ensure sensitive categories are shared securely across different user roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240830e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240830e68 ">To configure medical insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240830e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a Parent Subject.
    1. From the App Launcher, find and select **Subjects**.
    2. On the Subjects list view, click **New**.
    3. For Subject Name, enter a name for the top-level category.
        
        For example, Therapeutic Areas.
    4. Leave the Parent Subject field blank for top-level categories.
    5. To make sure users see the tag in their mobile capture form, select **Active**.
        
        If this is unchecked, users will not see the tag in their mobile capture form.
    6. Click **Save & New**.
2. Create a Child Subject.
    1. For Subject Name, enter the specific sub-category name.
        
        For example, Oncology.
    2. For Parent Subject, use the lookup icon to find and select the parent you created.
        
        For example, Therapeutic Areas.
    3. To make sure users see the tag in their mobile capture form, select **Active**.
    4. Save your changes.
3. Verify the hierarchy logic.
    1. From the Subjects tab, check your list to ensure you haven't created a Circular Reference.
        
        For example, making Oncology the parent of Therapeutic Areas while Therapeutic Areas is already the parent of Oncology.
    2. Salesforce uses the **TopicValidationHandler** trigger handler to automatically prevent the creation of circular parent-child relationships when updating Subject records to ensure a valid single-parent hierarchy structure.
4. Configure Subject Sharing.
    
    After your subjects are created, use standard Salesforce sharing settings to control user access to data and their experience.
    
    1. From Setup, in the Quick Find Box, find and select **Sharing Settings**.
    2. If your organization has sensitive categories, such as Off-Label, set the Subject Organization-Wide Default (OWD) to **Private**.
    3. From Setup, in the Quick Find Box, find and select **Public Groups**.
    4. Create a new Public Group specifically for your Medical users.
        
        See [Create and Edit Public Group](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US).
    5. From Setup, in the Quick Find Box, find and select **Sharing Settings**.
    6. Create a Subject Sharing Rule and configure the rule to share only the relevant Subjects with that Public Group so that field users don’t see restricted medical tags.
        
        For more information, see [Sharing and Record Access Features](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&language=en_US).
    
    You can extensively leverage standard Salesforce platform capabilities, such as Public Groups and Sharing Rules, to further customize Subject access across your org. This flexibility allows you to control data access in line with your organization's specific data governance principles and compliance requirements.

#### See Also

- [_Salesforce Help:_ Public and Personal Groups](https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&language=en_US)
- [_Salesforce Help:_ Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)