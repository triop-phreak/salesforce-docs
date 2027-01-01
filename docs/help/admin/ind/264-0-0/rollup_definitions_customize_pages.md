---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d835c0fc5fd55ed33d3c4a918b91776a4f10ab969f0634f895441e93f6d7abd
title: Customize Lightning Pages to View Record Rollup Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_customize_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_customize_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fd1762944b0549c715dab1724788848b06c9256f0c018b0c23cd44bd619766
description: To show record rollup results in a clear and organized format, add the prebuilt component to the rollup target object’s Lightning record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Lightning Pages to View Record Rollup Results

To show record rollup results in a clear and organized format, add the prebuilt component to the rollup target object’s Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1023e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1023e64 ">To customize a
              Lightning
              record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1023e64 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. Select the rollup target object, such as Party Relationship Group, and select **Lightning Record Pages**.
3. Click the page name, and then click **Edit**. If required, click **New** and create a page.
4. Drag the prebuilt component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    
    To show the rollup results, use the ShowRecordRollupResults or ShowMultipleRecordRollupResults component. To decide which component to use, review [the essential details about these components](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_components_overview.htm&language=en_US).
5. To use the ShowMultipleRecordRollupResults component, in the Properties pane, select the **ShowMultipleRecordRollupResults** component. Then, select one or more record rollup definitions that you want to show the results for and save the changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note You can add the ShowMultipleRecordRollupResults component only to the record details page of an Account, Party Relationship Group, or any custom object.
6. To use the ShowRecordRollupResults component, in the Properties pane, select the **ShowRecordRollupResults** Flexcard. Then, select the record rollup definition that you created for your use case.
    
    If there are multiple record aggregation definitions linked to this record ID, then include the ShowRecordRollupResults component for each record aggregation definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_note.png)
    
    Note To customize the ShowRecordRollupResults component, clone the component in Omnistudio, and then modify it.
7. Save your changes.
8. If your page is new, activate the page.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/images/icon_important.png)
    
    Important If the record rollup results contain any classic encrypted fields, the ShowRecordRollupResults and ShowMultipleRecordRollupResults components don't show these encrypted fields on the rollup target object’s record details page.

- **[Components for Showing Rollup Results](https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_components_overview.htm&release=264.0.0&type=5)**  
    ShowMultipleRecordRollupResults and ShowRecordRollupResults are the prebuilt components available with the record rollup definitions feature. To show record rollup results in a clear and organized format, add one of these components to the rollup target object’s Lightning record page. Review these essential details about these components.