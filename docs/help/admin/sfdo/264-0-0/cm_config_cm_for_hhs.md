---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbe852cdf971b5a1b1131b3f48eb088f8ac3cb450618048c6c562d2e477deaea
title: Configure Support for Household Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_config_cm_for_hhs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_config_cm_for_hhs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7559ea68ff90ffa72acce84f91ac9baa8192a805dd42cd0ed5f9d0721c7b66d
description: If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), update the Case Management Case Plans and Client Notes so that you see the Household Account as the beneficiary of the services delivered.
products:
  - Nonprofit
release: "264"
---
# Configure Support for Household Accounts

If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), update the Case Management Case Plans and Client Notes so that you see the Household Account as the beneficiary of the services delivered.

Some organizations, like food banks, deliver services that benefit an entire household. One designated "client of record" accepts those deliveries on the household's behalf.

Update the Case Management Case Plans and Client Notes so that you see the Household Account as the beneficiary of the services delivered via the Case Management app. If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), there are a set of configurations for you to put in place to indicate the relationships between Household Accounts and Case Plans, and Household Accounts and Program Engagements and Services.

- **[Add Accounts to Case Plans](https://help.salesforce.com/s/articleView?id=sfdo.cm_config_cm_for_hhs.htm&release=264.0.0&type=5)**  
    If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), add the Account to the highlight panel of the Case Plan.

## Add Accounts to Case Plans

If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), add the Account to the highlight panel of the Case Plan.

If your organization uses Case Management to deliver case management support and program benefits to a household (for example, a food bank), it is helpful to see the Account in the highlight panel of the Case Plan. This is really the only way to have visibility on the Account in Case Plans. The Case Plan Wizard only supports Contacts, not Accounts.

To add Accounts to the highlight panel in Case Plans, create a new custom formula field called Household Account and edit the Case Plan object's compact layout. For information on creating formula fields, see the [Create Formula Fields](https://trailhead.salesforce.com/en/content/learn/projects/customize-a-salesforce-object/create-formula-fields) unit in Trailhead.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. In the list of objects, click **Case Plan**.
4. Click **Fields & Relationships**.
5. Create a new custom formula field called Household Account and define it as a text field.
6. Set **Household Account (text) =** Contact\_\_r.Account.Name in the Advanced Formula Editor.
7. Select **Treat blank fields as blanks**.
8. Save the Household Account formula field.
9. In the left sidebar navigation, select **Compact Layouts**.
10. Select **Case Plan Compact Layout**.
11. Click **Edit** and refresh the page using Ctrl+R.
12. Use the arrows to move Household Account from Available Fields to Selected Fields.
    
    ![Household Account added to Compact Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/addhhtocompactlayout.png)
13. Click **Save**.
    
    ![Household Account on Case Plan highlight panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/hhaccounthighlightpanel.png)