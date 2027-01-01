---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825734115a1f8f31fde3d4059deb558cab7665a753a5e99b45b6cd799537d5a5
title: Record Information Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_record_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_record_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040de9a29247aeb08ef7b079a420ecc411dc0133689dde5697c1e1060eb51908
description: The Record Information Tabs component allows the user to display record information using tabs for Record Details, Related Records, Feed, and Activity Timeline.
products:
  - Experiences
release: "264"
---
# Record Information Tabs

The Record Information Tabs component allows the user to display record information using tabs for Record Details, Related Records, Feed, and Activity Timeline.

- You can use the Record Information Tabs component on custom record detail pages that you create. We recommend using it with the Record Banner component.
- You can modify what fields display in the Record Information Tabs component by customizing the object’s page layout.
- Related lists in the related tab show the number of related records in each list in parentheses. For example, if there are five related contacts related to an account, the related list shows Contacts (5). If there aren’t any related records, the list title shows (0).
- Site members with permissions can create new related records and send emails from the Related tab. They can also expand related record lists to see a longer list. These details are displayed on the generic Record Related List page. Related records in the related tab show the number of related records in parentheses.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Emails are supported in accounts, contacts, leads, opportunities, and campaigns.

The Customer Service template supports a record detail page that you can use out of the box with no configuration. All objects in your site without a preassigned record detail page use this generic page, called Record Detail, to display record data. For example, consider the scenario where a user lands on a case detail page. The page uses a preassigned case detail layout. The user clicks a contact in the related records. If you haven’t created a custom record detail page for contacts, the contact information is displayed using the generic Record Detail page.

1. From the Pages menu in Experience Builder, select Record Detail or your custom record detail page.
2. Select the **Record Information Tabs** component or drag the component from the Components panel to the page to add it.
3. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17829e81">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17829e84">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Record ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">The ID of the record. This value is automatically
                  populated.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Use tabbed activity view</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">If set, tabs are displayed grouped by the tab type. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Tab 1 Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">
                  <p>Label can be set to the following values: </p><a name="rss_record_information__ul_yd2_ngy_2hc"><!-- --></a>
                  <ul id="rss_record_information__ul_yd2_ngy_2hc">
                    <li>Record Details</li>

                    <li>Related Records</li>

                    <li>Feed</li>

                    <li>Activity Timeline</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Tab 2 Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">
                  <p>Label can be set to the following values: </p><a name="rss_record_information__ul_qln_pgy_2hc"><!-- --></a>
                  <ul id="rss_record_information__ul_qln_pgy_2hc">
                    <li>Record Details</li>

                    <li>Related Records</li>

                    <li>Feed</li>

                    <li>Activity Timeline</li>

                    <li>None</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Tab 3 Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">
                  <p>Label can be set to the following values: </p><a name="rss_record_information__ul_l4m_qgy_2hc"><!-- --></a>
                  <ul id="rss_record_information__ul_l4m_qgy_2hc">
                    <li>Record Details</li>

                    <li>Related Records</li>

                    <li>Feed</li>

                    <li>Activity Timeline</li>

                    <li>None</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 ">
                  <samp class="parmname">Tab 4 Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">
                  <p>Label can be set to the following values: </p><a name="rss_record_information__ul_egq_qgy_2hc"><!-- --></a>
                  <ul id="rss_record_information__ul_egq_qgy_2hc">
                    <li>Record Details</li>

                    <li>Related Records</li>

                    <li>Feed</li>

                    <li>Activity Timeline</li>

                    <li>None</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 "><samp class="parmname">Record Detail Tab Label</samp></td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">Label for the tab that shows record details. The default label is
                  Details.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 "><samp class="parmname">Related Records Tab Label</samp></td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">Label for the tab that shows lists of related records. The default label is
                  Related.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 "><samp class="parmname">Feed Tab Label</samp></td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">Label for the tab that shows the record feed. The default label is
                  Discussions. This label is used on mobile devices only.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e81 "><samp class="parmname">Activity Timeline Tab Label</samp></td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d17829e84 ">Label for the tab that shows the activity timeline. The default label is
                  Activity.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Record Information Tabs component:

![Record Information component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/record_information_component.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")