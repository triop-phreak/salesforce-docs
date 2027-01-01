---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee9ff0570db3637af7712e1beffaa7b08ef99ef497b27e3bcb9bf6031c932c7
title: Create Custom Tabs for Command Center for Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_create_custom_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_create_custom_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f368bc50641759ac874b7da9d20ea766c1500454f9ee3983d2d664142d198c1
description: Take advantage of the power of Command Center for Service by creating bespoke tabs for supervisors. Embed your own apps, components, or metrics on an Command Center for Service tab and share your page on the App Exchange, or use the custom tab for your own needs.
products:
  - Service Cloud
release: "264"
---
# Create Custom Tabs for Command Center for Service

Take advantage of the power of Command Center for Service by creating bespoke tabs for supervisors. Embed your own apps, components, or metrics on an Command Center for Service tab and share your page on the App Exchange, or use the custom tab for your own needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125722e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125722e57 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125722e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

These instructions refer to both pages and tabs, depending on the page you’re viewing, but they mean the same thing here.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. On the Lightning App Builder page, click **New**.
3. In the Create a new Lightning page panel, select **Command Center for Service Page**, and then click **Next**.
4. Enter a label for the new Supervisor page, and then click **Next**.
5. Select a template such as One Region, and then click **Next**.
6. Drag a component onto the page layout. Repeat for all the components you want on the Command Center for Service tab.
7. Modify any components as needed. For example, if you’re showing a report on the tab and have many kinds of reports, modify a report component to show the report you want.
8. Save your changes.
9. Click **Activate**. You can also click **Not Yet** and activate the page later in the App Builder toolbar.
10. From Setup, in the Quick Find box, enter Supervisor Configurations, and then select **Supervisor Configurations**.
11. Click **New** to create a supervisor configuration or click **Edit** next to a supervisor configuration you’re using.
12. Scroll down to the Define Visible Tabs section.
    
    Your new page is visible under Available Tabs.
13. Move the new page from Available Tabs to Selected Tabs. If you like, move it up, so it appears earlier on the tabs bar in Supervisor.
14. Click **Save**.
15. In Command Center for Service, refresh the page to see your new tab.

#### See Also

- [Change What Supervisors See in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&release=264.0.0&type=5 "Use a supervisor configuration to set which Command Center for Service tabs are visible, their order, and add custom tabs. You can specify which service reps, queues, skills, and actions a group of supervisors can see. To give your reps more privacy, hide the service rep timeline from these supervisors. You can set up a separate supervisor configuration for each group of supervisors.")
- [Get to Know the Command Center for Service Tabs](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_tabs_intro.htm&type=5&language=en_US)
- [Lightning Page Types](https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&type=5&language=en_US)