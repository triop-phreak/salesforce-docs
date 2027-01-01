---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 693e1ed7ee61fb7285f00fa2a371a1b4a0cade06f99280fe955e47d412f3be65
title: Configure Intakes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_config_intakes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d30f92fe5178ac06554337882531ec9af773755f14f9490952b42bde11b34d4
description: Customize and use Intakes for the nonprofit Case Management managed package.
products:
  - Nonprofit
release: "264"
---
# Configure Intakes

Customize and use Intakes for the nonprofit Case Management managed package.

Intake is the process by which candidates seeking support from your organization are evaluated for enrollment in your programs. Use Intakes to track this process from the initial inquiry to the final result, which could be an approval to receive services or a referral to another provider for help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note Salesforce offers managed package solutions for nonprofits in addition to the integrated platform solution Nonprofit Cloud. This content provides information about a nonprofit managed package. Find the Nonprofit Cloud documentation in [Nonprofit Cloud](https://help.salesforce.com/s/articleview?id=sfdo.nonprofit_cloud.htm). If you're not sure which version your organization uses, check with your Salesforce admin.

Intakes are a collection of information from the Contact, Assessment, Program Engagement, and Case objects. An edit on an Intake also edits the related record for that object. For example, changing a client's phone number on an Intake also changes the phone number on their Contact record.

- **[Required Setup for Intakes](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Intakes were released in Case Management version 1.14 (8/18/2020). If you started using Case Management before that date, or if the feature isn't configured in your org, complete the required setup steps.
- **[Configure Intake Checklists](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Configure and use Intake Checklists.
- **[Create Different Intake Processes](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    There are two ways to create different Intake processes, using Intake Checklists and record types.
- **[Configure Intake Stages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Edit, remove, or add new Intake Stages.
- **[Configure Intake Results](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Edit, remove, or add new Intake Results values.
- **[Customize Intake Fields on Intakes](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Customize Intake-specific fields on the Intake Layout.
- **[Customize the Look of Intake Record Pages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    The Intake Record Page includes commonly-used components like Intake Source, Client Information, Assessments, Documents, Intake Results, and Program Engagements. You can edit the page to move these components around, and within the Client Information component, you can modify the visibility of the client photo, badge, pronouns, watchlist, and Client ID elements.
- **[Customize Client Information on Intake Record Pages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Customize Client Information fields that display on Intakes, including Demographic Information, Contact Information, and Emergency Contact Information.
- **[Add Client Information Sections to Intake Record Pages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    You can create an entirely new Client Information section on the Intake Record Page, in addition to Demographic Information, Contact Information, and Emergency Contact Information.
- **[Edit Referral Related Lists on Intakes](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5)**  
    Edit the fields in custom related lists for Inbound Referrals and Outbound Referrals.

## Required Setup for Intakes

Intakes were released in Case Management version 1.14 (8/18/2020). If you started using Case Management before that date, or if the feature isn't configured in your org, complete the required setup steps.

Intakes were released in Case Management version 1.14 (8/18/2020). If you started using Case Management before that date, or if the feature isn't configured in your org, complete the required setup steps. If you already have Intakes in your org, you can skip this setup. If you plan to use Referrals, also complete the required setup in [Configure Referrals](https://help.salesforce.com/s/articleView?id=sfdo.cm_required_setup_for_intakes_referrals.htm&release=264.0.0&type=5 "The Referrals feature was released in Case Management version 1.14 (8/18/2020). If you started using Case Management before that date, or if the feature isn't configured in your org, complete these required set up steps.").

First, add Quick Actions to Intakes so that users can create Outbound Referrals and Program Engagements from an Intake.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager**.
3. Click **Intake**.
4. Click **Page Layouts**.
5. Click **Intake Layout**.
6. In the palette, click **Mobile & Lightning Actions**, then:
    
    - Drag **New Outbound Referral** to the Salesforce Mobile and Lightning Experience Actions section.
    - Drag **New Program Engagement** to the Salesforce Mobile and Lightning Experience Actions section.
7. Click **Save**.

Next, Add the Intake field to the Program Engagement page layout.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager**.
3. Click **Program Engagement**.
4. Click **Page Layouts**.
5. Click **Case Management Program Engagement Layout**.
6. Drag the **Intake** field from the palette to the Additional Details section.
7. Click **Save**.

Then, let users create Intakes from Outbound Referrals. You can enable Run Flows in user profiles or permission sets, or enable Flow User on a user detail page:

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. In the Quick Find box, enter Users, then click **Users**.
3. Click a user's name.
4. Click **Edit**.
5. Select **Flow User**.
6. Click **Save**.

Finally, if you plan to use Referrals, also complete the required setup in [Configure Referrals](https://help.salesforce.com/s/articleView?id=sfdo.cm_required_setup_for_intakes_referrals.htm&release=264.0.0&type=5 "The Referrals feature was released in Case Management version 1.14 (8/18/2020). If you started using Case Management before that date, or if the feature isn't configured in your org, complete these required set up steps.").

## Configure Intake Checklists

Configure and use Intake Checklists.

Create Intake Checklists to help users complete the intake process and navigate Intake records. Use Intake Checklists to guide users through necessary intake tasks, such as collecting personal information and completing assessments. Intake Checklists also help users navigate Intake records in a preferred order when you link tasks to page anchors that you configure on the Intake page layout.

Intake Checklists use an existing Salesforce feature, Action Plan Templates, to create individual checklists. After you create Action Plan Templates, use Action Plan Template Groups to group the checklists by criteria meaningful to your organization, such as by program. The Action Plan Templates and Action Plan Template Group tabs are accessible from the App Launcher in your org but aren't added to the Case Management app. If you want to learn about other ways to use Action Plan Templates, see [Enable Action Plans](https://help.salesforce.com/articleview?id=fsc_action_plans.htm&type=5) in Salesforce Help.

After you create Intake Checklists using Action Plan Templates and Action Plan Template Groups, users can add them to Intake records following your organization's guidelines. On an Intake, users add an Intake Checklist by selecting an Action Plan Template Group (1), such as Housing Program.

![Select Checklist Template dialog showing the Job Readiness Program and Housing Program options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/intake_checklist_1.png)

In the Action Plan Template Group, there can be one or more Action Plan Templates (2), such as Collect Personal Information, each with one or more Tasks (3), such as Collect Emergency Contact. Users can check off tasks as they complete them.

![Intake Checklist showing Action Plan Template options with tasks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/intake_checklist_2.png)

### One-Time Setup

To use Intake Checklists, complete these one-time setup tasks.

1. Give users access. See [User Permissions](https://help.salesforce.com/articleview?id=admin_userperms.htm&type=5) in Salesforce Help.
    
    1. For users to create Action Plan Templates and Action Plan Template Groups, give Read, Create, and Edit access on Action Plan Templates and Action Plan Template Groups. Confirm Action Plan Template tab visibility on user profiles; see [View and Edit Tab Settings](https://help.salesforce.com/articleview?id=users_tab_visibility.htm&type=5) in Salesforce Help.
    2. For users to add Intake Checklists to Intake records, give Create and, optionally, Delete access on Action Plan. Give Read access on Template and Template Groups. Finally, confirm that **Edit Tasks** is enabled in System Permissions, either from a user profile or permission set.
2. Set up Sharing Settings for Action Plan, Action Plan Template, and Action Plan Template Group. See [Sharing Settings](https://help.salesforce.com/articleview?id=managing_the_sharing_model.htm&type=5) in Salesforce Help.
3. If you previously made changes to the Intake record page: Edit the Intake page following [these instructions](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5 "Configure and use Intake Checklists.") and select either **Main Region with Header, Sticky Left Sidebar** (the checklist will not scroll with the page) or **Header and Left Sidebar** (the checklist will scroll with the page). Then, add the Action Plan Checklist component to the left sidebar, and in Field API Name of Action Plan Template Group lookup, enter caseman\_ \_ActionPlanTemplateGroup\_ \_c.

### Create an Intake Checklist

To create an Intake Checklist, create Action Plan Templates first, then add the Action Plan Templates to Action Plan Template Groups. An Action Plan Template is a set of tasks for users to complete when they intake clients that can be checked off upon completion. An example of an Action Plan Template is Collect Personal Information, with the tasks Collect Emergency Contact, Collect Contact Information, and Collect Demographic Information. 

After you create Action Plan Templates, add them to Action Plan Template Groups. Action Plan Template Groups are what users select when they add an Intake Checklist to an Intake record. Set up different Action Plan Template Groups for different programs to provide program-specific intake steps, for example, one for a Housing Program and one for a Job Readiness program. Although both Action Plan Template Groups are likely to include the Action Plan Template to Collect Personal Information, the Housing Program Action Plan Template Group might include an Action Plan Template named Housing Assessment, and the Job Readiness Program Action Plan Template Group might include an Action Plan Template named Employment Assessment.

You can also link an Action Plan Template to a page [anchor](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5) on a section of the Intake page. For example, you can add a page anchor from the Action Plan Template Employment Assessment to the section of the Intake page that has employment assessment information.

First, create Action Plan Templates.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
    
    1. Give the Action Plan Template a name that describes the tasks it contains; this is the name of your checklist. Our example is Collect Personal Information.
    2. Don't change the Action Plan Type—it will always be Industries.
    3. From Target Object, select **Intake**.
    4. Optionally, select **Let users add items to action plans** to let users add their own action plans to an Intake record.
    5. Click **Save**.
3. Click **New Task**.
    
    1. Enter a Subject, which is the name of a task. Our example is Collect Emergency Contact.
    2. Select a Priority.
    3. Enter the number of days that a user has to complete the task after they add the Intake Checklist to a record.
    4. Optionally, make the task required.
    5. Optionally, assign the task to a specific user. Tasks are automatically assigned to the person who creates the checklist on a record.
    6. Click **Save**.
    7. Optionally, click **New Task** to add additional tasks. In our example, we would also add Collect Contact Information and Collect Demographic Information.
4. When you're done, click **Publish Template**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)
    
    Note You won't be able to use the Action Plan Template until it's published. Action Plan Template tasks can't be changed after they're published.
5. Click **Publish**.
6. Optionally, create more Action Plan Templates. When you're done, move on to add Action Plan Templates to Action Plan Template Groups.

Next, add the Action Plan Templates to Action Plan Template Groups.

Now, users can [create Intake Checklists](https://help.salesforce.com/s/articleView?id=sfdo.cm_intake_new_clients.htm&release=264.0.0&type=5 "Use Intakes to collect information about potential clients so you can evaluate how to best help them.").

1. From the App Launcher, find and select **Action Plan Template Groups**.
2. Click **New**.
3. Give the Action Plan Template Group a name, which is the name that users will see when they select a checklist on an Intake record. Our example is Housing Program.
4. From Template Object, select **Intake\_ \_c**.
5. Click **Save**.
6. On the Action Plan Template Group, click the **Related** tab.
7. Next to Action Plan Template Group Items, click **New**.
    
    1. From Action Plan Template, search for and then select an Action Plan Template. Our example is Collect Personal Information.
    2. Enter a name that reflects the Action Plan Template you chose. For example, Collect Personal Information. This name isn't visible to users.
    3. Optionally, enter the order that the Action Plan Template will appear in the checklist. 0 is the top position, followed by 1, 2, 3, and so on.
    4. If you want to link the Action Plan Template to a page anchor already configured on Intakes, enter a page anchor name.
    5. Click **Save**.
8. Repeat step 7 to add additional Action Plan Templates. In our example, we’ll also add Housing Assessment.

### Optional: Add Anchors for Intake Checklists

Add page anchors from the Intake Checklist to sections of the Intake page to help users navigate Intake records. For example, if you have an Action Plan Template named Employment Assessment, add a page anchor to Assessments on the Intake page so you can link to it from the Intake Checklist.

1. Click the **Intakes** tab.
2. Click an Intake name.
3. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
4. Under Components, enter Page Anchor in the search bar.
5. Drag **Page Anchor** to the place on the page that you will link to.
6. In the right panel, under Anchor, enter a name for the anchor.
7. Click **Save**.
8. Click **Activate**. You have a few options for activating the Intake record page. For more information, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/articleview?id=lightning_app_builder_customize_lex_pages_activate.htm&type=5) in Salesforce Help.
    
    - Make the page the org default for the object.
    - Make the page the default object record page for specific Lightning apps.
    - Assign the page to a combination of Lightning apps, record types, and profiles.
    - Assign the page to a form factor, such as a desktop or phone.
9. On the activation screen, click the tab for the option you chose, and follow the steps to activate the page.
10. Add a link to the page anchor in an [Action Plan Template Group](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5).

### Optional: Allow the Intake Checklist to Scroll

Intake Checklists appear on the left sidebar of an Intake record in a fixed position, which means that the Intake Checklist always stays in the same position on the page, even when the page is scrolled. If you want the Intake Checklist to scroll with the rest of the page, or if you want to add other components to the left sidebar, you’ll need to change the page layout.

1. Click the **Intakes** tab.
2. Click an Intake name.
3. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
4. In the right panel, next to Template, click **Change**.
5. Select **Header and Left Sidebar**.
6. Leave the mappings as default, unless you want to make additional changes.
7. Click **Done**.

Then, make any additional changes to the [look of Intake record pages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5 "Customize and use Intakes for the nonprofit Case Management managed package.").

### Optional: Add Action Plans Related List

Let users add their own Action Plans on Intake records.

First, update the page layout for Intakes.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the Object Manager tab.
3. In the list of objects, click **Intake**.
4. Click **Page Layouts**.
5. Click **Intake Layout**.
6. In the palette, click **Related Lists**.
7. Drag Action Plans to the page layout.
8. Click **Save**.
9. Click **Yes**.

Then, add the related list to the Intake page.

1. Click the **Intakes** tab.
2. Click an Intake name.
3. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
4. From the Components panel on the left, find **Related List - Single** and drag it to the page layout.
5. Click **Save**.
6. Click **Activation…** You have a few options for activating the Intake record page: 
    
    1. Make the page the org default for the object.
    2. Make the page the default object record page for specific Lightning apps.
    3. Assign the page to a combination of Lightning apps, record types, and profiles.
    4. Assign the page to a form factor, such as a desktop or phone.
7. On the activation screen, click the tab for the option you chose, and follow the steps to activate the page.

## Create Different Intake Processes

There are two ways to create different Intake processes, using Intake Checklists and record types.

Your organization may need different intake processes based on your programs, the people applying for your programs, or your organization's policies. For example, you may need one type of Intake for a job readiness program and another type of Intake for a housing program.

There are two ways to create different Intake processes, using Intake Checklists and record types.

- Use [Intake Checklists](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5 "Customize and use Intakes for the nonprofit Case Management managed package.") to provide Case Managers with a list of steps tailored to different Intake processes. For example, create one Intake Checklist for your job readiness program and another Intake Checklist for your housing program. Each Intake Checklist would include tasks customized for their respective program. The housing program Intake Checklist would include housing history, housing status, and housing needs assessment, while the job readiness Intake Checklist would include collecting a resume, job history, and a skills assessment. With Intake Checklists, you don’t need to modify the Intake page layout.
- Use record types when you want to modify the fields or page layout on an Intake based on different processes, or if you have different support or approval processes. For example, if your housing program requires a housing assessment but your emergency assistance program doesn't require any assessments, create a Record Type named Housing and associate it to a page layout with Assessments. Then create a Record Type named Emergency Assistance and associate it to a page layout without Assessments.
    - Follow the instructions in [Create Record Types](https://help.salesforce.com/articleview?id=creating_record_types.htm&type=5) in Salesforce Help, and select **Intake** as the object. If you want to assign different page layouts for different record types, configure those first.
    - You may also want to create Intake Checklists for your different Record Types. You can create an Intake Checklist to match each Record Type, for example, an Intake Checklist for the housing program with steps that match the page layout for the housing program. If you use the same Record Type for multiple programs, you can create different Intake Checklists customized for each program.
    - If your organization uses Inbound Referrals and you want users to create Intakes from Inbound Referrals, also complete the steps in Create Intakes from Inbound Referrals using Record Types.

### Create Intakes from Inbound Referrals using Record Types

If your organization uses Inbound Referrals and Intake record types, and you want users to create Intakes from Inbound Referrals, complete these setup steps.

First, update the Referral to Intake flow to include Intake record types. For more information about using the Flow Builder, see [Flow Builder](https://help.salesforce.com/articleview?id=flow_builder.htm&type=5) in Salesforce Help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note If you customize flows in Case Management, your org won't receive automatic upgrades to flows in future Case Management package upgrades. You will need to manually apply the updates and save a new version of your custom flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Enter Flows in the Quick Find box, then click **Flows**.
3. Click **Referral to Intake**.
4. Click the Flow connector between Has Intake Id? and Set Intake Defaults, then press Delete on your keyboard to delete it.
5. Drag the **Select Intake Record Type** element to the left of Set Intake Defaults.
6. Drag the connector node from Has Intake Id? to Select Intake Record Type.
7. Drag the connector node from Select Intake Record Type to Set Intake Defaults.
8. Double-click **Set Intake Defaults**, then:
    
    1. Click **Add Assignment**.
    2. From Variable, select **varIntake.RecordTypeId**. Be sure to select the one with the period in it.
    3. From Operator, select **Equals**.
    4. From Value, select **varIntakeRecordTypeId**.
    5. Click **Done**.
9. Click **Save As**.
    
    1. Enter a Flow Label.
    2. Note the Flow API Name—you’ll need it in the next section!
    3. Click **Save**. You can ignore warnings that Lightning Runtime is required.
10. Click **Activate**.

Next, create a custom button to replace the Create Intake button on Inbound Referrals.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Case**.
4. Click **Buttons, Links, and Actions**.
5. Click **New Button or Link**.
6. Enter a label for the button. The default label is Create Intake, so use a label that will make sense to users in the context of your Intake process. The Name will be created automatically.
7. Optionally enter a Description.
8. From Display Type, select **Detail Page Button**.
9. From Behavior, select **Display in existing window without sidebar or header**.
10. From Content Source, select **URL**.
11. In the large text field, enter the following, but replace ENTER\_FLOW\_API\_NAME with the Flow API Name that you noted in the previous section.
    
    /lightning/cmp/caseman\_\_flowNavigator?c\_\_caseId={!Case.Id}&c\_\_flowApiName=ENTER\_FLOW\_API\_NAME
12. Click **Save**.
13. Click **OK**.

Then, replace the Create Intake button on Inbound Referrals with the custom button you created. 

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Case**.
4. Click **Case Page Layouts**.
5. Click **Inbound Referral**.
6. Under Salesforce Mobile and Lightning Experience Actions, drag **Create Intake** from the page layout back to the palette.
7. In the palette, click **Mobile & Lightning Actions**.
8. Drag the custom button you created to the Salesforce Mobile and Lightning Experience Actions section.
9. Click **Save**.

## Configure Intake Stages

Edit, remove, or add new Intake Stages.

Intake Stages are used to track the stage of an Intake. The default Intake Stages are: Not Started, In Progress, Awaiting Client Input, In Review, Not Approved, and Approved. You can edit, remove, or add new Intake Stages.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Intake**.
4. Click **Fields & Relationships**.
5. Click **Stage**.
6. Scroll to Values.
    
    - To create a new Intake Stage: Click **New**. If you have custom Record Types, select the Record Types to add the Stage to. Click **Save**.
    - To edit or delete an Intake Stage: Click **Edit** or **Del** next to the Intake Stage.

## Configure Intake Results

Edit, remove, or add new Intake Results values.

Intake Results are used to track the outcome of an Intake. The default Intake Results are: Approved, Not Approved: Client Declined Services, Not Approved: Referred Elsewhere, Not Approved: Rejected, and Pending. You can edit, remove, or add new Intake Results.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Intake**.
4. Click **Fields & Relationships**.
5. Click **Result**.
6. Scroll to Values.
    
    - To create a new Intake Result: Click **New**. If you have custom Record Types, select the Record Types to add the Result to. Click **Save**.
    - To edit or delete an Intake Result: Click **Edit** or **Del** next the Intake Result.

## Customize Intake Fields on Intakes

Customize Intake-specific fields on the Intake Layout.

You can customize Intake-specific fields on the Intake Layout. For example, customize Intake Results and Stage. To customize Client Information fields that display on the Intake, including Demographic Information, Contact Information, and Emergency Contact Information, see [Customize Client Information on Intake Record Pages](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5 "Customize and use Intakes for the nonprofit Case Management managed package.").

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Page Layouts**.
4. Click **Intake Layouts**.
5. To add a field, drag it from the palette onto the layout. To remove a field, drag it back to the palette.
6. Click **Save**.

## Customize the Look of Intake Record Pages

The Intake Record Page includes commonly-used components like Intake Source, Client Information, Assessments, Documents, Intake Results, and Program Engagements. You can edit the page to move these components around, and within the Client Information component, you can modify the visibility of the client photo, badge, pronouns, watchlist, and Client ID elements.

1. Click the **Intakes** tab.
2. Click an Intake name.
3. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
4. Add, remove, or edit sections and components.
5. When you're done, click **Save**.
6. Click **Activate**. You have a few options for activating the Intake record page.
    
    - Make the page the org default for the object.
    - Make the page the default object record page for specific Lightning apps.
    - Assign the page to a combination of Lightning apps, record types, and profiles.
    - Assign the page to a form factor, such as a desktop or phone.
7. On the activation screen, click the tab for the option you've chosen, and follow the steps to activate the page.

For more information, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/articleview?id=lightning_app_builder_customize_lex_pages_activate.htm&type=5) in Salesforce Help.

## Customize Client Information on Intake Record Pages

Customize Client Information fields that display on Intakes, including Demographic Information, Contact Information, and Emergency Contact Information.

To customize Intake-specific fields on the Intake Layout, for example, to customize Intake Results and Intake Stage, see [Customize Intake fields on Intakes](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_intakes.htm&release=264.0.0&type=5 "Customize and use Intakes for the nonprofit Case Management managed package.").

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Contact**.
4. Click **Buttons, Links, and Actions**.
5. Click the name of the section you want to update, for example, Demographic Information.
6. Click **Edit Layout**.
7. Drag fields from the palette to the page layout. You can also hover over an existing field and click the minus button to remove a field.
8. Click **Save**.

## Add Client Information Sections to Intake Record Pages

You can create an entirely new Client Information section on the Intake Record Page, in addition to Demographic Information, Contact Information, and Emergency Contact Information.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Contact**.
4. Click **Buttons, Links, and Actions**.
5. Click **New Action**.
6. From Action Type, select **Update a Record**.
7. Enter a label for the section you want to create, for example, Housing Information. Then, click **Save**.
8. Drag the Contact fields from the palette to the section layout, then click **Save**.
9. Go to the Intakes tab and find an Intake with a Contact associated with it. Click the Intake Name.
10. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
11. In the left panel, find the Related Record component and drag it to where you want it to appear on the Intake Record Page.
12. In the right panel:
    
    - In Header Label, enter the name you want users to see. For example, Housing Information.
    - Click **Edit Lookup Field**.
    - For First Lookup, select **Contact**. For Second Lookup, select **Use This Contact**. Then click **Done**.
    - From Update Action, select the name of the section you created in step 7.
13. Click **Save**.
14. Click **Activate**.  You have a few options for activating the Intake record page.
    
    - Make the page the org default for the object.
    - Make the page the default object record page for specific Lightning apps.
    - Assign the page to a combination of Lightning apps, record types, and profiles.
    - Assign the page to a form factor, such as a desktop or phone.
15. On the activation screen, click the tab for the option you've chosen, and follow the steps to activate the page.

For more information, see [Activate Lightning Experience Record Pages](https://help.salesforce.com/articleview?id=lightning_app_builder_customize_lex_pages_activate.htm&type=5) in Salesforce Help.

## Edit Referral Related Lists on Intakes

Edit the fields in custom related lists for Inbound Referrals and Outbound Referrals.

Intakes include custom related lists for Inbound Referrals and Outbound Referrals to show inbound and outbound referrals related to an Intake. You can edit the fields in these custom related lists, just be sure that the fields you want to add are already created in Fields & Relationships on the Case object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note Unlike standard related lists, when you make changes to these custom related lists, you need to click the refresh button on the related list component on the Intake to see the changes.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click **Case**.
4. Click **Field Sets**.
5. Click either **Inbound Referrals Related List** or **Outbound Referrals Related List**.
6. To add a field, drag it from the palette to **In the Field Set**. To remove a field, drag it back to the palette.
7. Click **Save**.