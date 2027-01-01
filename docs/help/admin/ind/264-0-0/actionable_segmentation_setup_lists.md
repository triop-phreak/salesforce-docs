---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ac8c41513e6bb6b970031d79b25982faaead540cf86ad2188f2ab6225b7d114
title: Create and Manage Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_setup_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_setup_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4134fa85d491445fbcb834c48a08f1a7c525bb61ba20299661f53b754fe3f984
description: Create actionable lists using actionable list definitions. Customize column preferences when creating lists according to business needs. Edit actionable lists to update name, description, priority, and list status. Refresh lists by adding latest dataset records to existing actionable lists. Add more members to existing actionable lists.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Manage Actionable Lists

Create actionable lists using actionable list definitions. Customize column preferences when creating lists according to business needs. Edit actionable lists to update name, description, priority, and list status. Refresh lists by adding latest dataset records to existing actionable lists. Add more members to existing actionable lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

- **[Create Actionable Lists From List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&release=264.0.0&type=5)**  
    Create an actionable list by using an actionable list definition. You can specify list filtering criteria when creating a list. Before creating a list, ensure that your Salesforce admin has already created and activated the actionable list definition that you plan to use.
- **[Edit Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_edit_lists.htm&release=264.0.0&type=5)**  
    List creators can edit an existing actionable list to change its name, description, priority, and list status.
- **[Add Latest Matching Dataset Records to Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_refresh_lists.htm&release=264.0.0&type=5)**  
    As a list creator, manually add the latest dataset records that match the filter criteria associated with the list to get an up-to-date actionable list.
- **[Add More Members to Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_add_members.htm&release=264.0.0&type=5)**  
    Add more members to an existing actionable list, which helps list creators to revise the member list iteratively based on the changing business needs.
- **[Update List Member Count with Flow](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_update_count_with_flow.htm&release=264.0.0&type=5)**  
    List creators must run the List Member Count API to get the latest count of list members if these members are added to the list through APEX code or Connect API. Use a flow with HTTP Callout action to invoke the List Member Count API, which is a no-code approach and helps you to update the list member count easily and quickly.
- **[Add Members to Actionable Lists with a Quick Action](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_add_object_records.htm&release=264.0.0&type=5)**  
    List creatorscan add account, contact, case, opportunity, and lead records to existing actionable lists quickly with the Add to an Actionable List quick action. List creators can use this quick action from list views on object pages or from record pages.
- **[Share Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_share_lists.htm&release=264.0.0&type=5)**  
    Like all Salesforce objects, actionable lists are governed by your sharing model. To make sure that the right colleagues have access to the right lists, a list creator can extend sharing for your own lists one by one.