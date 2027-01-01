---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff59386e5a844c1b79e57cc06a8c025766fa2384678be013115b9289be5e6a1b
title: Set Tab Visibility and Assign Object Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_tab_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_tab_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3795f2ed44bcfe0e05be3baa1394f8a9c71e87b67bfb7451f0a2ef7619821bb4
description: To create, edit, and view actionable lists, set the tab visibility, and enable permissions for the Actionable List, Action List Member, and Actionable List Column objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Tab Visibility and Assign Object Permissions

To create, edit, and view actionable lists, set the tab visibility, and enable permissions for the Actionable List, Action List Member, and Actionable List Column objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that you're editing.
3. Click **Edit**.
4. Go to Tab Settings, and select **Default On** for these settings: Actionable List Builder, Actionable Lists
5. Go to Administrative Permissions, and select **View Setup and Configuration**.
6. Under Standard Object Permissions, locate these objects and assign permissions according to the profiles:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note
    
    - For Sales executives or managers or advisors who plan to create actionable lists, assign these permissions:
        - Actionable List, and then select **Read**, **Create**, **Edit**, and **Delete**.
        - Action List Member, and then select **Read**, **Create**, **Edit**, **Delete**, and **View All Records**.
        - Actionable List Column, and then select **Read**, **Create**, **Edit**, and **Delete**.
    - For Sales executives or managers or advisors who plan to add more members to existing actionable lists, assign these permissions:
        - Actionable List, and then select **Read**.
        - Action List Member, and then select **Read**, and **Edit**.
        - Actionable List Column, and then select **Read**.
7. Save your changes.
8. Repeat these steps for other profiles.