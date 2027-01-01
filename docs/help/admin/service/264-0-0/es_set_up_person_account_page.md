---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fe02fdc9922f699ed211ffafa2b6bd103e8935b8855c94a11eb7d1728a9ff2b
title: Set Up Person Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_set_up_person_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_set_up_person_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 481857043308053f3b223f0915051e8ded8dfbc51cdad6a9c6c5e387fcde2f7e
description: Add the Action Launcher, Employee Profile Card, Employee Details, and Timeline components to the Person Account record page. These components provide your service reps quick access to employee information and actions for assisting employees.
products:
  - Service Cloud
release: "264"
---
# Set Up Person Account Page

Add the Action Launcher, Employee Profile Card, Employee Details, and Timeline components to the Person Account record page. These components provide your service reps quick access to employee information and actions for assisting employees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127061e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127061e55 ">To set up the person account record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127061e55 ">HrServiceWorkspaceHrPsnl</td>

          </tr>
        </tbody>
      </table>

Enable the Person Account object to set up the person account page. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).

1. Edit a Person Account record page in Lightning App Builder.
2. To change the template:
    1. Click **Change**.
    2. Select the **Header, Subheader, Left Sidebar** template, and then click **Next**.
    3. Click **Done**.
3. Delete the Highlights Panel.
4. Add the Action Launcher component and configure it:
    1. From the Components tab, drag the Action Launcher component to the subheader of the canvas.
    2. Configure the Action Launcher. See [Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&type=5&language=en_US).
5. Delete the existing component from the left sidebar.
6. Add the Employee Profile Card component and configure it:
    1. From the Components tab, drag the Employee Profile Card component to the left sidebar.
    2. Configure Employee Profile Card. See [Configure Employee Profile Card Component](https://help.salesforce.com/s/articleView?id=service.es_configure_the_employee_profile_component.htm&release=264.0.0&type=5 "The Person Account Record page in HR Service Console contains the Employee Profile Card component. The component shows employee information to the service representative. You can also add the component to a case, messaging session, and voice call record page.").
7. Select the Tabs component, and click **Add Tab** in the component properties pane.
8. Click the newly added tab, and select **Custom** in the Tab Label dropdown list.
9. Type Employee Details in the Custom Label field, and then click **Done**.
10. In the component properties pane, drag the Employee Details tab to the top to make it the first tab in the Tabs component.
11. From the Components tab, drag the Employee Details component to the Employee Details tab in the Tabs component.
    
    This component shows details about an employee and their employment with their organization.
12. In the component properties pane, drag the Details tab up to make it the second tab in the Tabs component.
13. Click **Add Tab** in the component properties pane.
14. Select the newly added tab, and then select **Custom** in the Tab Label dropdown list.
15. Type Cases in the Custom Label field, and then click **Done**.
16. Delete the existing components in the Cases tab.
17. From the Components tab, drag the Related List - Single component to the Cases tab in the Tabs component.
18. In the component properties pane, select **Cases** in the Related List dropdown list.
19. In the component properties pane, select **Basic List** in the Related List Type dropdown list.
20. From the Components tab, drag the Timeline component to the canvas.
    
    The preconfigured Timeline shows events from the Case object. Modify the Timeline configuration to suit your business requirements. See [View Events Using Timeline in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline.htm&type=5&language=en_US).
21. Save your changes.
22. Click **Activate**.
23. Click the **App, Record Type, and Profile** tab, and then click **Assign to Apps, Record Types, and Profiles**.
24. Select the **HR Service Console** app to display the person account record page, and then click **Next**.
25. For the HR Service Console app, the page is applied to the desktop form factor by default. Click **Next**.
26. To show the person account record page to a specific record type, select the **Person Account** record type, and then click **Next**.
27. To show the person account record page to specific profiles, select the **Standard User** and **System Administrator** profiles, and click **Next**.
28. Review the assignments and save your changes.
29. Save the changes made to the person account record page.
30. To see the changes made to the person account record page, click ![Back icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/employee_service/es_back_arrow.png).