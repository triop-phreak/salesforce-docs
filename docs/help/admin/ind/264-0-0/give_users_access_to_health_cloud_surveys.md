---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd28caf2a45744432076e3d09d9c29078d577d8134df3269c19ab5e4a2e54655
title: Give Users Access to Health Cloud Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/give_users_access_to_health_cloud_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.give_users_access_to_health_cloud_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b705d21939399fbdfb97da803efed81016d06ac6d9d582a14b63d615dd6ffae3
description: Enable care coordinators to send surveys to patients and other care team members.
products:
  - Health
release: "264"
---
# Give Users Access to Health Cloud Surveys

Enable care coordinators to send surveys to patients and other care team members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

Give your users access to surveys by adding a subtab in the patient record.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to Card View Dropdown.
3. Create an item in your Patient Card view by clicking **New**.
    
    Enter values as follows:
    
    Name
    
    Name of the parent category that contains child menu navigation items. Enter a name, such as Surveys.
    
    Category Label
    
    Choose a label. You can use the same value as the **Category Name**.
    
    Category Name
    
    If you have many subtabs, enter a parent category name to help users find this child menu item. The category name is just a heading and isn’t a clickable navigation link. For example, Engagement.
    
    Default Subtab
    
    Select **Default Subtab** if you want this item on all dropdowns you create in Health Cloud.
    
    URL Parameter
    
    Leave blank.
    
    Tab Type
    
    Enter Subtab.
    
    Subcategory Name
    
    Enter a name for the clickable link that opens the page or tab. Use the same value you chose for the Name field.
    
    Subcategory Label
    
    Choose a label, preceded by Tab\_. Use the same value you chose for Subcategory Name. For example: Tab\_Survey
    
    Subtab Sort Order
    
    Enter a numerical value to indicate where on the list this item appears. Higher numbers appear lower on the list.
    
    Page Type
    
    Enter VFPage.
    
    URL
    
    Enter /apex/HealthCloudGA\_\_HcAssessmentPage.