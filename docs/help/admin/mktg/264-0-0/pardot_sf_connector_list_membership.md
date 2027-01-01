---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf0fc651ae2273a4fbf6ab282646a7232d83bb919e12afca20985e99f9638309
title: Let Users Edit List Membership in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_list_membership.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_list_membership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91ab1ebc06bc5a68cb515338644d8f25acee23c30fc1c9852036c1fd8b761bbb
description: Users can add and remove leads and contacts from CRM-visible, Account Engagement segmentation lists without leaving Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Let Users Edit List Membership in Salesforce

Users can add and remove leads and contacts from CRM-visible, Account Engagement segmentation lists without leaving Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103928e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">To change connector settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">To edit <span>Account Engagement</span> list settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103928e45 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, make sure that the Prospect List Membership Visualforce page is available on lead and contact page layouts.
2. Open the Salesforce Connector page.
    - In Account Engagement, select **Admin** and then select **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce Connector, and select **Edit**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and select **Edit Settings**.
3. Select **Automatically create prospects if they are created as a Lead or Contact in Salesforce**.
4. If your business unit doesn’t allow multiple prospects with the same email address, select **Allow editing of Prospect Lists within the CRM**.
    
    If your business unit allows multiple prospects with the same email address, skip this step.
5. Save your changes.
6. For each segmentation list that you want to make available in Salesforce, edit the list and select **CRM Visible**.

#### See Also

- [Salesforce Connector Settings](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_settings_reference.htm&release=264.0.0&type=5 "These settings are available when adding or editing the Salesforce connector.")
- [Show Account Engagement Data in Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_show_pardot_data.htm&release=264.0.0&type=5 "The AppExchange application adds Account Engagement fields and Visualforce pages, but they’re not displayed automatically. To display them, add them to your Salesforce lead and contact page layouts.")
- [Create a Static List](https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_create_a_list.htm&release=264.0.0&type=5 "A list is a group of prospects that you can use to send list emails or to feed engagement programs. To add prospects to a static list, you can add them manually or use automations.")