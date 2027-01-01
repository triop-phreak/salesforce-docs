---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0ab77831583e55f841a5456cc05abb0702edd91de56f8afefe2deda28e65ab
title: Add Attendees to an Interaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_interaction_attendees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_interaction_attendees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcf5490c5e3b3de8e3bba24894554803656974e4f49f619d71a184f6ace71b8d
description: You can add one or more users or contacts as attendees to an interaction.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Attendees to an Interaction

You can add one or more users or contacts as attendees to an interaction.

### Required Editions

Ensure that the Interaction Attendees Lightning component is added to the interaction record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d865e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d865e68 ">To add attendees to an interaction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d865e68 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select Interactions.
2. On an interaction record page, on the Interaction Attendees component, click **Add Interaction Attendees**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
    
    Note If you haven’t already created interaction attendees, click **New** to create and add one at the same time.
3. From the Attendee Type list, select **Internal** or **External**.
4. From the Individual list, select **User** or **Contact**, and then select a user or contact ID.
5. Click **Add**.
6. To add more users or contacts as attendees, repeat steps 2 through 4.
7. Save your changes.

#### See Also

- [Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&release=264.0.0&type=5 "To enable the Interaction Summaries feature in your Salesforce org, enable the Interaction Summary setting. Add the Interaction Summaries Lightning component to the home or account page. On the account page, the Interaction Summaries component shows all interaction summaries for that account. On the Home page, it shows interaction summaries for all accounts that the user has access to. Next, add the Interaction Attendees Lightning component to the interaction summary or interaction page.")