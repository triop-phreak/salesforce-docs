---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38b6964ed05718af5f4af5495ca87a6ccb28dff126dc7330cd0b7a6c932dcf65
title: Configure the Intelligent Program Comparison Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_the_intelligent_program_comparison_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_the_intelligent_program_comparison_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911ac2c333a77afc9af496d741f3d02ac97dcbff012e27e1bdc31d785cfdad04
description: Configure the flow’s access, displayed program details, and comparison limit so learners can compare their enrolled program with other programs.
products:
  - Education
release: "264"
---
# Configure the Intelligent Program Comparison Engine

Configure the flow’s access, displayed program details, and comparison limit so learners can compare their enrolled program with other programs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To clone and configure the screen flow: | Education Cloud Full Access |

## Configure Sharing and Permissions

Before you set up the Intelligent Program Comparison Engine, update the sharing settings for objects and create a permission set for community members to run flows.

1. [Create sharing sets for learners](https://help.salesforce.com/s/articleView?id=sfdo.ec_sharing_sets_for_learners.htm&release=264.0.0&type=5 "To enable learners to view only their own degree plans, create sharing sets where their contact is set on the lookup to contact on the pathway record.").
2. To provide access for learners in the Education portal, create and assign a permission set.
    1. In Setup, find and select **Permission Sets**.
    2. Click **New**.
    3. Enter a label for your permission set, and then press Tab to fill the API name.
        
        For example, enter Community Member Flow Permission.
    4. Save your changes.
    5. In Find Settings, find and select **Run Flows**.
    6. Click **Edit**.
    7. Select **Run Flows**, and save your changes.
    8. Assign the permission set to the community members who run the comparison flow.
3. Add the new permission set to your Education portal.
    
    See [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleview?id=platform.networks_customize_members.htm).

## Clone the Screen Flow

Clone the Compare Learning Program Plans screen flow so that you can configure it for students and advisors to use.

1. In Setup, find and select **Flows**.
2. Click **Compare Learning Program Plans**.
3. Click **Save As New Flow**.
4. Enter a flow label and an API name.
5. Save your changes.

## Configure the Selection View

Identify the fields from the learning program and learning program plan records that you want to show when students, advisors, registrars, and faculty select the programs that they want to compare.

1. In your version of the Compare Learning Program Plans screen flow, click the **Show Learning Program Plans to Compare** screen element, and then click **Edit Element**.
2. Click the **Program Plan Selection** component.
3. In the Select Fields to Display section on the properties panel, move the fields that you want to use for comparison from the Available list to the Selected list.
4. Click **Done**.

## Configure the Comparison View

Identify the fields from the learning program and learning program plan records that you want to use to compare the student's enrolled program with the programs selected for evaluation.

1. Click the **Compare Programs** screen element, and then click **Edit Element**.
2. Click the **Program Plan Comparison View** component.
3. In the Select Fields to Display section on the properties panel, move the fields that you want to show for comparison from the Available list to the Selected list.
4. Click **Done**.

## Set the Maximum Number of Programs to Compare

The maximum number of programs that users can compare is set to 100 by default. If you change this limit, for best results, we recommend setting it to a number below 500.

1. In Setup, find and select **Flows**.
2. Click the **Compare Learning Program Plans** flow.
3. In the flow diagram, click the element **Show Learning Program Plans to Compare**. Click **Edit Element**.
    
    ![Compare Learning Programs flow with open Show Learning Program Plans to Compare element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_show_learning_program_plans_to_compare_element.png)
4. On the Edit Screen dialog box, select the Program Plan Selection component.
5. In the properties panel, enter a number in the Maximum Records to Show field.
    
    ![Selected Program Plan Selection component and editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_program_plan_selection_component.png)

## Save and Activate Your Flow

After you configure the flow, save your changes and then activate the flow. See [Activate or Deactivate a Flow Version](https://help.salesforce.com/s/articleview?id=platform.flow_distribute_activate.htm).