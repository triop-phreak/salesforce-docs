---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdb71343d1596359a18e296827b93af4fb3b63f713e5898f58edb976b7d38632
title: Create an Advisor Partner User to Access Financial Services Cloud Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_external_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_external_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c9d159b1453957228cf05c6808c131d042d9997b39a2ff3d3695f9b1d29ba17
description: Configure a contact as an advisor partner user so that the contact can access the Financial Services Cloud Experience Cloud site.
products:
  - Financial Services
release: "264"
---
# Create an Advisor Partner User to Access Financial Services Cloud Experience Cloud Site

Configure a contact as an advisor partner user so that the contact can access the Financial Services Cloud Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you can configure a contact as an advisor partner user, the owner of the contact record must have a role assigned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Complete these steps in Salesforce Classic.

1. Assign a role to the owner of the contact record.
    1. From Setup, enter user in Quick Find, then select **Users** | **Users**.
    2. Next to the owner of the contact record, click **Edit**.
    3. From the General Information section, select a role, such as CEO.
    4. Save your changes.
2. Enable the contact and the contact’s related account as external partner users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The contact must have a standard related account.
    
    1. From the contact record page, click the account name in Related Accounts.
    2. Select **Manage External User** | **Enable Partner User**.
    3. From the New User page, in the General Information section, select the **Partner Community** user license and **Advisor Partner Community** profile.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Community user licenses and profiles are used in Experience Cloud sites.
    4. Save your changes.
    5. From the contact record page, select **Manage External User** | **Enable Partner User**.
    6. From the New User page, in the General Information section, select the **Partner Community** user license and **Advisor Partner Community** profile.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Community user licenses and profiles are used in Experience Cloud sites.
    7. Save your changes.
3. Assign a permission set.
    1. From the contact’s user page, click **Permission Set Assignments** and then click **Edit Assignments**.
    2. From Available Permission Sets, select **Advisor Partner Community** then click **Add**.
    3. Save your changes.
        
        If the site is activated, an email is sent to the advisor partner user with site access information.

Next, you can configure Financial Services Cloud Lightning components in your site with Experience Builder.

#### See Also

- [Create Custom Pages with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&type=5&language=en_US)
- [How to Provision Salesforce Communities Users](https://developer.salesforce.com/blogs/developer-relations/2014/06/how-to-provision-salesforce-communities-users.html)