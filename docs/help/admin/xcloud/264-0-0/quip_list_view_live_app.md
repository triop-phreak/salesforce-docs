---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67f3a7baa5dd60b7abea7ddd9d050ecf2a0ac52d5456505a583b5a9b68f4ec38
title: Add a Salesforce List View in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_list_view_live_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_list_view_live_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 872d5329469dfc21819b2737ac94ebd4ef87237506ac1bc577a86874ce3e7f0f
description: Bulk update your Salesforce list views, add next steps, and keep your team in the know. The Salesforce List live app uses live Salesforce data so that your list views are always current.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add a Salesforce List View in Quip

Bulk update your Salesforce list views, add next steps, and keep your team in the know. The Salesforce List live app uses live Salesforce data so that your list views are always current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

When you import a list view into Quip, you see only the data that you have access to. You can see records that you own, have read or write access to, or are shared with you. List views also include records owned by or shared with users in roles below you in the hierarchy. The fields you see depend on your page layout and field-level security settings.

1. In a document, enter @Salesforce List.
    
    ![Select a List View button in Quip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_select_list.png)
2. Click **Select a List View**.
3. To import a Salesforce record list view, select **Record List**, and click **Next**.
4. Search for the list you want to import by object type, and click **OK**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip You can add list views from different Salesforce orgs to the same document. To import a list view from a different org, click the org name in the left-hand corner, and select the org you want to pull data from.
5. Select the columns that you want to appear in your list view by using the arrows to move them from **Available Columns** to **Selected Columns**.
    
    ![Select list view columns modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_list_view_columns.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip For easier viewing of longer list views, limit the number of rows per page. In **Rows per page**, enter the number of rows you want to show per list view page. You can change the configuration later by selecting **Configure List View** from the Salesforce List dropdown.
6. Click **OK**.
7. To update a list view field, click **![pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/dashboard_pencil_icon.png)**, and enter your new text. Edited fields appear in yellow.
8. To save your changes to Salesforce, click **Save to Salesforce**. To revert your list view to its original state, click **Discard All Changes**.
9. To add comments and next steps, click the **comment bubble**, and place the yellow dot where you want to leave your comments.

[See Salesforce List live app considerations and limitations.](https://help.salesforce.com/s/articleView?id=xcloud.quip_list_considerations.htm&release=264.0.0&type=5 "As you add the Salesforce List live app to your documents, keep in mind these considerations.")

#### See Also

- [Supported Fields in Salesforce Live Apps and Data Mentions](https://help.salesforce.com/s/articleView?id=xcloud.quip_supported_fields_live_apps.htm&release=264.0.0&type=5 "To add Salesforce live apps and data mentions to your documents, check which Salesforce fields are supported.")
- [List Views in Quip: Supported Objects and Lists](https://help.salesforce.com/s/articleView?id=xcloud.quip_list_view_objects.htm&release=264.0.0&type=5 "To add live list views to your documents, check which objects, values, and fields are supported for your Salesforce org.")
- [Add a Salesforce Template Related List](https://help.salesforce.com/s/articleView?id=xcloud.quip_template_related_list.htm&release=264.0.0&type=5 "As you set up your templates, use Template Related Lists. When a user creates a document from your embedded template, the Salesforce template related lists automatically populate with the record’s data and continue to stay up to date. Configure the Salesforce List live app in Quip to auto-populate with a list of Opportunities related to an Account.")