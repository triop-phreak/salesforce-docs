---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06b0efa4d535ea02cd85b0e5fc4fb51cf2beb4296b6730c3ce425470437f89d7
title: Enable and Configure Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_enable_config_interaction_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f5ab027baabdacc5af1b7835130e5cf64216b8773506e1a14dd9c1bdf8d83a
description: To enable the Interaction Summaries feature in your Salesforce org, enable the Interaction Summary setting. Add the Interaction Summaries Lightning component to the home or account page. On the account page, the Interaction Summaries component shows all interaction summaries for that account. On the Home page, it shows interaction summaries for all accounts that the user has access to. Next, add the Interaction Attendees Lightning component to the interaction summary or interaction page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable and Configure Interaction Summaries

To enable the Interaction Summaries feature in your Salesforce org, enable the Interaction Summary setting. Add the Interaction Summaries Lightning component to the home or account page. On the account page, the Interaction Summaries component shows all interaction summaries for that account. On the Home page, it shows interaction summaries for all accounts that the user has access to. Next, add the Interaction Attendees Lightning component to the interaction summary or interaction page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1404e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1404e64 ">To enable and configure interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1404e64 ">
              <p dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)

Note Make sure that your users have Read access to the **Related To** field on the **Task** object, in addition to object and Field permissions on the Interaction Summary object. The Interaction Summaries component uses this field to retrieve related records. Without this access, the component returns a missing object permission error even when all Interaction Summary permissions are granted. Grant access through a permission set or a user profile. To update a profile, from Setup, in the Quick Find box, enter Profiles, and then select **Profiles**. Select a profile, and then edit the Field permissions in the **Task** object settings.

1. Enable the Interaction Summary setting.
    1. From Setup, in the Quick Find box, enter Interaction Summary, and then select **Interaction Summary Settings**.
    2. Enable **Interaction Summary**.
2. Add the Interaction Summaries component to the home page or any object record page.
    1. On the home page or the object record page, click the Setup icon, and select **Edit Page**.
    2. Drag the Interaction Summaries component to the page.
    3. Select a value from the **Lookup Field** dropdown menu.
        
        The component uses the Lookup Field value to populate the interaction summary records on the component.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
        
        Note For Home page, the component ignores the lookup field value and shows all records that a user can access. Before you add the component and configure the Lookup Field, create a lookup from the Interaction Summary object to the required object. The values in the Lookup Field dropdown menu depend on the record page that you’re editing.
    4. Save your changes.
3. Add the Interaction Attendees component to the interaction summary or interaction page.
    1. On the interaction summary or interaction record page, click the Setup icon, and select **Edit Page**.
    2. Drag the Interaction Attendees component to the page or to a tab on the page.
    3. Save your changes.
4. Add the Account Interactions component to the account record page.
    1. From Setup, in the Quick Find box, enter Interaction Summary, and then select Interaction Summary Settings.
    2. Enable **View Account Interaction as Admin**.
        
        This setting allows you to configure the Account Interactions component and determine whether to show data on the component for everyone with admin privileges.
    3. On the account record page, click the Setup icon, and select **Edit Page**.
    4. Drag the Account Interactions component to the page or to a tab on the page.
    5. Select **View data as an admin**.
        
        By default, users’ access privileges control what data is shown on the component. You can override this default setting so that the component shows everyone the total number of interactions and all interacting users.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
        
        Note Before you can enable this setting, the View Account Interaction as Admin feature setting must be enabled for Interaction Summaries.
5. Configure related lists for the Interaction object to show all accounts related to an interaction on the Interaction Related Account related list.
    1. From Setup, open **Object Manager**.
    2. In the Quick Find box, enter Interaction, and then select **Interaction**.
    3. Click **Page Layouts**, and then select **Interaction Layout**.
    4. On the palette, select **Related Lists**.
    5. Drag the **Interaction Related Account** from the object palette to the Related Lists container.
    6. Under Related Lists, double-click the **Interaction Related Account** related list or click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/wrench.gif)).
    7. Under Columns, select the fields to include in the related list, and define the order in which the fields display. Select how to sort the records. The default is by record ID.
    8. Click **OK**. Your changes aren’t saved until you save the page layout.
    9. Save the page layout.