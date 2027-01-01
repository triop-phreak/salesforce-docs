---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c2f7e273da62ec42c2596a8303d18689b6b9c8e54def1a63823a1cd3c16384
title: Set Up Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_interaction_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9077d14a77bc37226146d0ffe4535173c9e31605dc32315880fda4efa1373899
description: Enable interaction summaries and enhanced notes interface. Add the Interaction Summaries component to the Lightning record page of relevant objects, such as Case. Then, give users access to interaction summaries, enable interest tags, and configure field-level security on the Interaction Notes Published field so that users can publish the notes.
products:
  - Public Sector
release: "264"
---
# Set Up Interaction Summaries

Enable interaction summaries and enhanced notes interface. Add the Interaction Summaries component to the Lightning record page of relevant objects, such as Case. Then, give users access to interaction summaries, enable interest tags, and configure field-level security on the Interaction Notes Published field so that users can publish the notes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94673e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To set up and use Interaction Summaries:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">Interaction Summary</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To configure sharing settings for interactions and interaction summaries:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">
                <p>Interaction Summary </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To access participant management and advanced configuration for compliant data
                sharing:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">Compliant Data Sharing Manager</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To configure interest tags:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">
                <p>Interaction Summary </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To create a permission set:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">To assign a permission set to users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94673e67 ">Assign Permission Sets</td>

            </tr>
          </tbody>
        </table>

## Enable Interaction Summaries and Enhanced Notes

Enable caseworkers and other users to capture and share notes of meetings and conversations with clients in an efficient and compliant manner.

1. From Setup, in the Quick Find box, enter Interaction Summary, and then, under Program and Case Management Settings, select **Interaction Summary Settings**.
2. Turn on **Interaction Summary**.
3. Turn on **Enhanced Interaction Note Interface**.
    
    The enhanced interaction note interface is the guided flow that enables users to seamlessly create meeting notes; add interaction details, attendees, and interest tags; and share the notes with other users.

## Add the Interaction Summaries Component to a Lightning Record Page

Add the Interaction Summaries component to the Lightning record page of relevant objects so that it’s easy for caseworkers and others to access.

When setting up interaction summaries for an investigative case, you can skip this task. The predefined case record page layout, known as Casework Overview, includes a tab with the Interaction Summaries component.

Here’s how to add the Interaction Summaries component to the Lightning record page of the Case object.

1. From the App Launcher, find and select **Cases**.
2. Select a case.
3. Click ![The Setup icon, which is a gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
4. Select the Tabs component on the page canvas and, in the properties panel, click **Add Tab**.
5. Click the new tab’s label and select **Custom**.
6. Enter a name, such as Interaction Summary, and then click **Done**.
7. From the Components panel, drag **Interaction Summaries** to the new tab on the canvas.
8. In the properties panel, for Lookup Field, select **Related Record**.
    
    The component uses the Lookup Field value to populate the interaction summary records on the component. The Lookup Field values can vary for different objects. For example, on Account, select Account or Partner Account.

## Give Users Access to Interaction Summaries

Allow users to control access to interaction summaries so that they can collaborate effectively with other users.

When working with cases, care plans, complaints, and other objects, constituent privacy is important. Here are the default access settings for interaction summaries:

- The org-wide default sharing setting for interaction summaries is Private for both internal and external access. As a result, by default, interaction summaries are available only to the users who create them.
- The Grant Access Using Hierarchies option is enabled for interactions and interaction summaries. As a result, users in a role hierarchy have access to interactions and interaction summaries for all users who are below them in the hierarchy, which potentially gives too many people access to private constituent data.

Expand user access by updating the org-wide sharing setting for interaction summaries, or by creating sharing rules on interaction summaries.

Restrict user access by enabling parent object-level access, or by configuring compliant data sharing on interactions and interaction summaries.

Parent object-level access

Provide users access to interaction summaries based on the permission level of the parent object that the interaction summaries look up to. For example, caseworkers with access to a case get access to all of the related interaction summaries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You can disable access based on the parent object at any time.

The Related Record field on an interaction summary record provides the list of supported parent objects. To manage user access to interaction summaries under an account, use compliant data sharing.

Compliant data sharing

Configure compliant data sharing for the Interaction and Interaction Summary objects to control user access to interaction summaries. Make sure that you first create a permission set that's based on the Complaint DataSharing license, and assign it to the users. Then, disable the settings for role hierarchy–based sharing for the Interaction and Interaction Summary objects, which disables the Grant Access Using Hierarchies option for the objects.

After you configure compliant data sharing, the interaction note interface shows the options to share the note with other users.

- To enable parent object-level access:
    1. From Setup, in the Quick Find box, enter Interaction Summary and then, under Program and Case Management Settings, select **Interaction Summary Settings**.
    2. Turn on **Interaction Summary Custom sharing provider**.
- To configure compliant data sharing.
    1. From Setup, in the Quick Find box, search for and then select **Permission Sets**.
    2. Click **New**.
    3. Enter Compliant Data Sharing Manager as the label, and then press Tab to automatically populate the API Name.
    4. For License, select **Compliant DataSharing**.
    5. Save your changes.
        
        The newly created permission set needs some additional system permissions, so add those permissions now.
    6. Click **System Permissions** and then click **Edit**.
    7. Turn on **Use Compliant Data Sharing** and click **Save**.
        
        Now, assign the permission set to the users, such as caseworkers.
    8. In the Quick Find box, enter Users, and then select **Users**.
    9. Under the Full Name column, select the name of the user, and click **Permission Set Assignments | Edit Assignments**.
    10. Move the **Compliant Data Sharing Manager** and **Interaction Summary** sets from the Available Permission Sets list to the Enabled Permission Sets list, and save your changes.
    11. In the Quick Find box, enter Interaction Summary and then, under Program and Case Management Settings, select **Interaction Summary Settings**.
    12. Disable **Role Hierarchy-Based Sharing for Interaction Summary**, **Role Hierarchy-Based Sharing for Interactions**, and **Interaction Summary Custom sharing provider**.
    13. In the Quick Find box, enter Compliant Data Sharing, and then select **Object Enablement Settings**.
    14. Turn on compliant data sharing for CRM users for **Interaction**.
        
        To share an interaction and to access the Interaction Participant object, ensure that compliant data sharing is enabled for the Interaction object.
    15. Turn on compliant data sharing for CRM users for **Interaction Summary**.
        
        To share an interaction summary and to access the Interaction Summary Participant object, ensure that compliant data sharing is enabled for the Interaction Summary object.
    16. Select **Participant Roles** and then create participant roles with default access levels, as required.
        
        For example, create a role named Notes Publisher with read/write access for the Interaction Summary parent object, and create another role named Notes Reviewer that has read-only access to the Interaction Summary parent object.

## Enable Topics and Interest Tags

For users to relate interest tags to interaction notes, first enable topics for objects. Then give users permission to create, edit, and delete interest tags and tag categories. Finally, enable interest tags.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Topics, and then select **Topics for Objects**.
2. Select **Interaction Summary**, and then select **Enable Topics**.
3. Save your work.
4. In the Quick Find box, enter Profiles, and then select **Profiles**.
5. Click the profile name for users who work with interaction summaries, such as caseworkers, and then click **Edit**.
6. In System Permissions, select these permissions: Assign Topics, Create Topics, Delete Topics, Edit Topics, and Merge Topics.
7. Save your changes.
8. Turn on interest tags.
    1. In the Quick Find box, enter Interest Tags, and then select **Interest Tags**.
    2. Turn on **Interest Tags**.

## Specify Interaction Notes Field-Level Security

To allow selected user profiles to publish notes, update field-level security for the Interaction Note Published field on the Interaction Summary object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note If your Public Sector org was created before Summer ‘24, before continuing, add the Interaction Notes Published field to the Interaction Summary object’s page layout.

1. From the object management settings for Interaction Summary, select **Fields & Relationships**.
2. Select **Interaction Note Published**.
3. Select **Set Field-Level Security**.
4. Select **Visible** for all applicable user profiles, such as Standard User.
5. Save your changes.

#### See Also

- [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)
- [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&type=5&language=en_US)