---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10501fe74313baf0df4602f634d628bda0bce75cb3aa1a485a6a29b4b483b3e
title: Design and Assign Softphone Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_admin_phonelayouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_admin_phonelayouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38c59e91a32a5fe02bf380a2e5e6264a63d0e2362b438444da0d31bdc66c0492
description: A softphone is a customizable call-control tool that appears to users assigned to a call center. Similar to page layouts, you can design custom softphone layouts and assign them to Call Center users based on their user profile.
products:
  - Service Cloud
release: "264"
---
# Design and Assign Softphone Layouts

A softphone is a customizable call-control tool that appears to users assigned to a call center. Similar to page layouts, you can design custom softphone layouts and assign them to Call Center users based on their user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43968e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e75 ">To view, create, edit, or delete a softphone layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e75 ">Manage Call Centers </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e75 ">To assign a softphone layout to a user profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e75 ">Manage Call Centers </td>

          </tr>
        </tbody>
      </table>

## Design a Custom Softphone Layout

In a softphone layout, you can control the call-related fields that are displayed and the Salesforce objects that are searched for an incoming call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, enter Softphone Layouts in the Quick Find box, then select **Softphone Layouts**.
2. Click **New** to create a softphone layout definition, or click **Edit** next to the name of an existing layout definition to view or modify it.
3. In the Name field, enter a label that uniquely identifies your softphone layout definition.
4. In the Select Call Type picklist, choose the type of call for which the currently displayed softphone layout must be used. Every softphone layout definition allows you to specify different layouts for inbound, outbound, and internal calls. These three layouts are grouped in a single softphone layout definition.
5. In the Display these call-related fields section, click **Edit** to add, remove, or change the order of fields in the currently displayed softphone layout:
    
    - To add a field to the softphone layout, select it in the Available list and click **Add**.
    - To remove a field from the softphone layout, select it in the Selections list and click **Remove**.
    - To change the order of a field in the softphone layout, select it in the Selections list and click **Up** or **Down**.
    
    Any changes that you make are automatically updated in the softphone layout preview image on the right side of the page. To hide the Available and Selections lists, click **Collapse**.
    
    Phone-related fields only appear in a user's softphone if a valid value for that field is available. For example, if you add a Caller ID field to the layout of an outbound call, Caller ID doesn’t appear.
6. In the Display these Salesforce Objects section, click **Add/Remove Objects** to add, remove, or change the order of links to call-related objects.
7. Below the list of selected objects, click **Edit** next to each If single <Object> found, display row to specify the fields that must be displayed in the softphone layout if a single record for that object is the only record found. You can add, remove, or change the order of fields.
8. In the Screen Pop Settings section (for inbound call types), click **Edit** next to each type of record-matching row to specify which screens display when the details of an inbound call match or don't match existing records in Salesforce. The following table describes each record-matching row and its screen pop options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:23.696682464454973%">
                  <col style="width:23.696682464454973%">
                  <col style="width:52.60663507109005%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43968e302">Record-Matching Row</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43968e305">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43968e308">Screen Pop Options</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Record-Matching Row" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e302 ">
                      <samp class="parmname">Screen pops open within</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e305 ">Use to set where screen pops display.</td>

                    <td data-label="Screen Pop Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e308 ">
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Existing browser window</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display in open browser windows.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">New browser window or tab</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display in new browser windows or tabs.</dd>

                      </dl>
                      <p>Users' browsers handle these settings differently:</p>
                      <ul>
                        <li>Internet Explorer 6.0 always displays screen pops in new windows.</li>

                        <li>Internet Explorer 7.0 displays screen pops based on what users select in its tabs
                          settings.</li>

                        <li>Firefox 3.5 displays screen pops based on what users select in its tabs
                          settings.</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Record-Matching Row" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e302 ">
                      <samp class="parmname">No matching records</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e305 ">Use to set the screen pop options for when the details of an inbound call don't
                      match any existing Salesforce records.</td>

                    <td data-label="Screen Pop Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e308 "><a name="cti_admin_phonelayoutscreate__PopNoScreen"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__PopNoScreen">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Don't pop any screen</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select if you don't want any screen to display.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to new</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a new record page you specify from the dropdown list.</dd>

                      </dl>
                      <a name="cti_admin_phonelayoutscreate__PopVF"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__PopVF">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to Visualforce page</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific Visualforce page.</dd>
                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The CTI adapter passes data from the call to the Visualforce page via a URL,
                          including at least <code>ANI</code> (the caller ID) and <code>DNIS</code> (the number that the caller dialed). The URL can
                          pass more data to the Visualforce page if necessary.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to flow</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific flow. You can use active screen flows only.</dd>

                      </dl>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Record-Matching Row" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e302 ">
                      <samp class="parmname">Single-matching record</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e305 ">Use to set the screen pop options for when the details of an inbound call match one
                      existing Salesforce record.</td>

                    <td data-label="Screen Pop Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e308 "><a name="cti_admin_phonelayoutscreate__dl_vcj_q2d_rcc"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__dl_vcj_q2d_rcc">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Don't pop any screen</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select if you don't want any screen to display.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop detail page</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display the matching record's detail page.</dd>

                      </dl>
                      <a name="cti_admin_phonelayoutscreate__dl_xdj_q2d_rcc"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__dl_xdj_q2d_rcc">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to Visualforce page</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific Visualforce page.</dd>
                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The CTI adapter passes data from the call to the Visualforce page via a URL,
                          including at least <code>ANI</code> (the caller ID) and <code>DNIS</code> (the number that the caller dialed). The URL can
                          pass more data to the Visualforce page if necessary.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to flow</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific flow. You can use active screen flows only.</dd>

                      </dl>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Record-Matching Row" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e302 ">
                      <samp class="parmname">Multiple-matching records</samp>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e305 ">Use to set the screen pop options for when the details of an inbound call match more
                      than one existing Salesforce record.</td>

                    <td data-label="Screen Pop Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d43968e308 "><a name="cti_admin_phonelayoutscreate__dl_ffj_q2d_rcc"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__dl_ffj_q2d_rcc">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Don't pop any screen</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select if you don't want any screen to display.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to search page</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a search page.</dd>

                      </dl>
                      <a name="cti_admin_phonelayoutscreate__dl_fgj_q2d_rcc"><!-- --></a>
                      <dl id="cti_admin_phonelayoutscreate__dl_fgj_q2d_rcc">

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to Visualforce page</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific Visualforce page.</dd>
                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The CTI adapter passes data from the call to the Visualforce page via a URL,
                          including at least <code>ANI</code> (the caller ID) and <code>DNIS</code> (the number that the caller dialed). The URL can
                          pass more data to the Visualforce page if necessary.</dd>

                      </dl>
                      <dl>

                        <dt style="font-weight:bold;padding-top:.25rem;">
                          <samp class="parmname">Pop to flow</samp>
                        </dt>

                        <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Select to display a specific flow. You can use active screen flows only.</dd>

                      </dl>
                    </td>

                  </tr>
                </tbody>
              </table>
    
    To hide expanded record-matching rows, click **Collapse**.
9. Configure softphone layouts for any remaining call types in the Select Call Type picklist.
10. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Some Salesforce CRM Call Center features aren’t available with your softphone because of customizations that have been made for your organization. See your administrator for details.

## Assign a Softphone Layout to a User Profile

When you have defined one or more custom softphone layouts, assign them to user profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, enter Softphone Layouts in the Quick Find box, then select **Softphone Layouts**.
2. Click **Layout Assignment**.
3. For each user profile that appears in the page, select the softphone layout that the profile must use. Profiles are only listed in this page if they include users that are currently assigned to a call center, or if they have already been assigned a custom softphone layout.
4. Click **Save**.

Call center users see their newly assigned softphone layout the next time they log into Salesforce.

#### See Also

- [_Developer Guide_: Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)
- [Set Up a Call Center](https://help.salesforce.com/s/articleView?id=service.cti_admin_overview.htm&release=264.0.0&type=5 "Before Salesforce users can access and use a call center, an administrator must complete various tasks.")
- [Design and Assign Softphone Layouts](https://help.salesforce.com/s/articleView?id=service.cti_admin_phonelayouts.htm&release=264.0.0&type=5 "A softphone is a customizable call-control tool that appears to users assigned to a call center. Similar to page layouts, you can design custom softphone layouts and assign them to Call Center users based on their user profile.")