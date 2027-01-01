---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cc3009b683eceaa0efdc63ea7d19be837b2ae080fe842d359b01eff286fcd86
title: Edit Your Search Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_edit_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_edit_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec53fe9444b43711adc433bed090ea295cf5c714ec842f14bf77b7978d31e7f3
description: Take a look at how you can edit and customize your search layout to best fit your users needs.
products:
  - Cross Cloud
release: "264"
---
# Edit Your Search Layout

Take a look at how you can edit and customize your search layout to best fit your users needs.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Choose the object that you want to edit, and then select **Search Layouts**.
3. To edit the layout, from the dropdown menu across from layout, select **Edit**.
4. To change what’s visible on the page, move fields between Available Fields and Selected Fields.
5. Customize and sort fields.
    
    1. To customize the fields that appear as column headings in the layout, select one or more fields, and then click **Add** or **Remove**.
    2. To sort fields in the layout, select one or more fields in the Selected Fields list, and then click **Up** or **Down**.
    3. To select multiple fields as a group, use SHIFT+click.
    4. To select multiple fields individually, use CTRL+click.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)
    
    Note When you edit an object’s default layout in Salesforce Classic, you can select **Override the search result column customizations for all users** to overwrite all your customizations and restore them to your org-wide default settings. This setting resets users' customized search layout to use the one that's assigned to their profile. This option doesn't apply to Salesforce Lightning.
6. Save your changes.

#### See Also

- [Explore the Salesforce Setup Menu](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US)
- [Optimize Search Results](https://help.salesforce.com/s/articleView?id=ai.search_manager_optimize.htm&release=264.0.0&type=5 "Ensure that users see relevant results. Manage searchable objects and fields, filter out irrelevant results with rules, and select which objects to always search. ")