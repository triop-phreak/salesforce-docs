---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73974469cded5d07a234f23e8d91aecdf527c8f57b312b23f70d3ab706bff677
title: Components That Visualize Groups and Relationships (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_visualizing_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_visualizing_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef9641258e130b7ca0c052fa14521e9c3db6be209f4b10b66dbfa3f8310c50e
description: Financial Services Cloud offers several components to visualize groups and relationships in Lightning pages.
products:
  - Financial Services
release: "264"
---
# Components That Visualize Groups and Relationships (Managed Package)

Financial Services Cloud offers several components to visualize groups and relationships in Lightning pages.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Financial Services Cloud Components That Visualize Groups and Relationships">
      <caption>Financial Services Cloud Components That Visualize Groups and Relationships</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92518e57">Component</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92518e60">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92518e63">Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">ARC - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">Renders the Actionable Relationship Center hierarchy for an account or contact.
            Use at person and group levels.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Standard</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Group Members (Configurable) - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">Displays relationship group members, associated information, and task subtypes in
            a compact grid. To customize the member details displayed, use a custom Account field
            set. Use at person and group levels.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Group Members - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">Displays relationship group members and age, phone, mobile, email, next and last
            interaction dates, and task subtypes in a list. Use at person and group
            levels.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Related Account - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">Displays related accounts for a person or a group. Displays Account Contact
            Relationships on a person’s page and Account Account Relationships on a group’s
            page.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Related Contact - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">
            <p>Displays Account Contact Relationships for a person or group.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This
                  component doesn’t display standard contacts that look up to accounts. The standard
                  Contacts related list displays contacts that look up to accounts.</div>
              </div>
            </div>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Relationship Group List - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">Displays a person’s groups and group members as a related list. Use at the person
            level. Create and customize the WM_Client_Relationship_Groups Account field set to
            control what fields the top section of the component displays. Create and customize
            the WM_Client_Relationship_Group_Members Contact field set to control what fields the
            first subsection of the component displays. Create and customize the
            WM_Client_Relationship_Group_Members Account field set to control what fields the
            second subsection of the component displays.</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e57 ">Relationship Map - Financial Services Cloud</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e60 ">
            <ul>
              <li>Displays a visual model of relationships for accounts, contacts, and
                individuals. Use at person and group levels.</li>

              <li>The Relationship Map component supports up to 100 relationship groups for a
                single node. However, a high volume of overall connections, such as related
                accounts or contacts, may affect component performance even if you have fewer than
                100 groups.</li>

            </ul>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d92518e63 ">Custom</td>

        </tr>
      </tbody>
    </table>

- **[Control Who Sees What on the Relationship Map and in Group Builder (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_who_sees_what.htm&release=264.0.0&type=5)**  
    Provide the right level of detail on the Relationship Map and Group Builder based on users’ roles, such as advisor, banker, or teller. Edit Lightning pages to show or hide Related Accounts and Related Contacts.
- **[Customize Field Sets for the Relationship Group List Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_group_field_sets.htm&release=264.0.0&type=5)**  
    Customize field sets to affect the relationship group and group member information displayed in Relationship Group List - Financial Services Cloud component. This component is used on an individual or person account profile’s Relationships tab.
- **[Set Up Group Member (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_member_details.htm&release=264.0.0&type=5)**  
    The Group Member (Configurable) component displays relationship group members, associated information, and task subtypes in a compact grid. Customize the group member details to display by creating a field set and associating it with the component.

#### See Also

- [Set Up Group Member (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_member_details.htm&release=264.0.0&type=5 "The Group Member (Configurable) component displays relationship group members, associated information, and task subtypes in a compact grid. Customize the group member details to display by creating a field set and associating it with the component.")
- [Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&type=5&language=en_US)
- [Customize the Relationship Group List Component’s Group Detail (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_relationship_groups_field_set.htm&release=264.0.0&type=5 "Create or edit the WM_Client_Relationship_Groups field set to customize the top table of the Relationship Group List - Financial Services Cloud component. The component is displayed on a person account or individual profile’s Relationships tab.")