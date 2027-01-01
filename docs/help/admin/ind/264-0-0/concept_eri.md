---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fdc83d73039e8669c9638999319152108041343f6513d43bfd1d0534a549386
title: Set Up Einstein Relationship Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_eri.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_eri.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12710c510982caf6ffd53cd6a5a9c7b606f6d8ac92e2ec9d9928cf7e06e6dff
description: To enable your sales team to use Einstein Relationship Insights, configure the objects and records that track relationships between people, companies, or people and companies.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Einstein Relationship Insights

To enable your sales team to use Einstein Relationship Insights, configure the objects and records that track relationships between people, companies, or people and companies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition with Einstein Relationship Insights Basic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in:&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

Configure the connected app for Einstein Relationship Insights, and then assign licenses to users. From Setup, in the Quick Find box, enter Einstein, and then select **Einstein Relationship Intelligence**. Enable Einstein Relationship Insights, and then select the object connections to enable your users to explore the objects. Choose the location at which the Einstein Relationship Insights component appears on the page layout, and then add the component to the page.

Use a new and dedicated database to save your relationship object mappings. For the mandatory database migration to take effect, turn off and then turn on Einstein Relationship Insights, and then save the object configurations. This is a mandatory task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_note.png)

Note To configure session security for government cloud organizations, deselect **Lock sessions to the IP address from which they originated** in Session Settings. For more information about how to configure Session Security Settings, see [Salesforce Help](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US).

1. **[Assign Licenses to Users](https://help.salesforce.com/s/articleView?id=ind.task_admin_assign_licenses.htm&release=264.0.0&type=5)**  
    For your users to access Einstein Relationship Insights, assign a license.
2. **[Enable and Configure Einstein Relationship Insights](https://help.salesforce.com/s/articleView?id=ind.task_admin_enable_eri.htm&release=264.0.0&type=5)**  
    Enable Einstein Relationship Insights to configure the person record and company record objects. Use the record of interest to see recommended relationships. Enable content sources so that your users can explore relationships. For example, connect with Twitter as a content source and enable your users to search for content on Twitter and view recommended relationships based on the attachments.
3. **[Manage Access to the Einstein Relationship Insights App](https://help.salesforce.com/s/articleView?id=ind.task_admin_configure_connected_apps.htm&release=264.0.0&type=5)**  
    Enable access to the connected app for your users to access Einstein Relationship Insights.
4. **[Add the Einstein Relationship Insights Component to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.task_admin_add_eritopage.htm&release=264.0.0&type=5)**  
    To ensure the Einstein Relationship Insights component is displayed to your users, add the component to page layouts. Add the component to the pages that correspond to the selected people object and company object.
5. **[Add the Einstein Relationship Insights Digest Component to the Home Page](https://help.salesforce.com/s/articleView?id=ind.task_admin_add_eridigest.htm&release=264.0.0&type=5)**  
    Add the Einstein Relationship Digest Component to the home page so that your sales reps can see relationship updates from the records they follow, on their home page.