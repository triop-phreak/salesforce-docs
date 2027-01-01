---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 391562ba5ab6e73947b6fe4416e593206dd779922af72996ee87214cec4d0128
title: Perform Actions on a Salesforce Record from CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_actions_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_actions_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0615c4bf7cefe67dde34162e9f476d8717454b9607ee67d7ccffb2affaff8e9f
description: As you gain insights into your business from CRM Analytics, you sometimes perform actions on an underlying Salesforce record. No need to exit CRM Analytics. You can invoke a Salesforce action on the record directly from CRM Analytics. You can also open web pages, such as search the web for the company name listed in a CRM Analytics lens or dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Perform Actions on a Salesforce Record from CRM Analytics

As you gain insights into your business from CRM Analytics, you sometimes perform actions on an underlying Salesforce record. No need to exit CRM Analytics. You can invoke a Salesforce action on the record directly from CRM Analytics. You can also open web pages, such as search the web for the company name listed in a CRM Analytics lens or dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181095e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e34 ">To edit a dataset:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e34 ">To create actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e34 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

You can add an action menu to any dataset field, except a measure. These actions appear in CRM Analytics chart legends and table cells.

![The action menu appears for each opportunity name in the dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_menu_for_opps.png)

CRM Analytics supports the following object and global actions defined in Salesforce:

- Create, update, and change owner actions for object records. Global quick actions aren’t supported.
- Log a Call actions.
- Custom actions to invoke flows, Lightning components, and Visualforce Pages. Canvas apps aren’t supported. Lightning components that use Lightning events, like `force:createRecord` or `lightning:navigate`, are supported in embedded dashboards, but not in Analytics Studio.
- Standard Chatter actions except for File.

Actions assigned to a page layout for the User object aren’t supported. Actions are only available for the local org, and aren’t supported for multi-org records. Actions are configured from a dataset or from the table chart view in a lens.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Some actions result in a dashboard refresh. For dashboards with multiple pages, the refresh can result returning to the home page.

- Configure actions from a dataset
    
    - Edit the dataset.
        
        ![The Configure Actions button appears at the top of the dataset edit page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dataset.png)
    - Click the Configure Actions button (![Configure Actions button that appears at top of dataset edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_configure_actions_button.png)).
    - In the left pane, select the dataset field where you want the action menu to appear.
        
        ![After you select a dimension, you can start configuring the action in the right pane.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_config_select_dim.png)
- Configure actions from a table.
    
    From the table view in a lens, from the dimension column’s action menu, select **Configure Actions**.
    
    ![Configure Actions menu for dimension column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actionability_configure_actions.png)
- In the Record ID Field, select the dataset field that contains the record ID of the object that you want to perform the action on.
    
    For instance, if the dataset has Opportunity ID and Account ID fields, select Account ID to perform actions on the account records. CRM Analytics uses the ID to identify the Salesforce object and record to perform the action on.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note In values tables, CRM Analytics uses the ID from the table row to perform the action on if the record ID field used in the Configure Actions setup is included in the query.
- In Display Fields, choose which dataset fields to show users. An action can apply to multiple Salesforce records. Specifying the dataset fields narrows the choices and helps users pick the correct record to perform the action on.
    
    For example, if you enable actions on opportunity records, you can show the opportunity name, account name, and opportunity owner name to help users pick the right opportunity.
- To let users open a Salesforce record or URL, select **Open Salesforce record**, choose the action in the Open field, and then enter a tooltip. Users see the tooltip when they hover over the action in a CRM Analytics lens or dashboard.
    
    ![After you select the option, more options appear that allow you to specify whether to open a Salesforce record or URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_open_salesforce_record.png)
    
    Choose one of the following actions.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181095e196">Action</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181095e198">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e196 ">Salesforce Record </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e198 ">Opens the Salesforce record. CRM Analytics searches for the record in the
                same org where it’s running. </td>
            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e196 ">Salesforce Record (Multiple Orgs) </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e198 ">Opens the Salesforce record from another org. If the dataset contains records
                from multiple orgs, select this option. In the Org ID Field, select the dataset
                field that contains the org ID. To enable CRM Analytics to connect to each org,
                select <strong class="uicontrol">Manage Orgs</strong> and specify the URL for each
                org.</td>
            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e196 ">URL</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181095e198 ">
                <p>Opens a URL that uses HTTP or HTTPS protocols.</p>
                <div>
                  <p>Use the following syntax to pass a dataset field as a parameter in the URL:
                  </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{{row.&lt;dataset_field_dev_name&gt;}}</code></pre>
                </div>
                <p>For example, <code>http://www.google.com?q={{row.AccountName}}</code></p>
                <div>
                  <p>If you don’t specify the URL, CRM Analytics uses the org’s URL. For example,
                    you can specify the following parameter to open the Account record in
                    Salesforce:</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code> /{{row.AccountId}}</code></pre>
                </div>
                <p style="margin-bottom:0;">CRM Analytics retrieves the Account ID from the AccountId field in the dataset
                  record.</p>
              </td>
            </tr>
          </tbody>
        </table>
- To enable users to perform actions on a Salesforce record, select **Perform Salesforce actions** and then choose the actions. The list of actions varies based on the object identified by the Record ID Field.
    
     
    | Option | Description |
    | --- | --- |
    | All actions | Adds all actions defined in the page layout for this object, including new ones created later. |
    | Choose actions | Select from the list of currently available actions. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The list contains a superset of all actions defined in all page layouts for the Salesforce object. Actions are only available for the local org, and aren’t supported for multi-org records.
    
    ![All applicable actions for the Opportunity object appear.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_select_salesforce_actions.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note A CRM Analytics user sees only the actions that you select and that are assigned to their page layout. If the predefined actions are overridden for the Salesforce mobile app and Lightning Experience in a page layout, CRM Analytics displays only the actions that are added to both the Quick Actions in the Salesforce Classic Publisher and the Salesforce Mobile and Lightning Experience Actions sections of the layout.
    
    ![The page layout has a section for actions in Salesforce Classic Publisher, and Mobile and Lightning actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_actions_sfdc_and_lightning.png)
- Click **Save**.

- **[Record Actions Example](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_record_actions_example.htm&release=264.0.0&type=5)**  
    Each week, opportunity owners analyze their opportunities using a CRM Analytics dashboard. Sometimes, they must update an opportunity. To help them perform the update without going back and forth between CRM Analytics and Sales Cloud, you decide to set up CRM Analytics actions. To let CRM Analytics dashboard viewers update an opportunity record from CRM Analytics, you add the Update Opportunity action to the Opportunity Name field in a CRM Analytics dataset. The first step is to set up the action in Salesforce and then add the action to the CRM Analytics dataset field.