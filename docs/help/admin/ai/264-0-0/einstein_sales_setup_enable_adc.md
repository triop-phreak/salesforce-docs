---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 868e66b0963f035bd3147378f9c81b7319abbc9f3476b438dd3900d869ab9f14
title: Enable Einstein Automated Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_enable_adc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_adc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db650964a86cde1a8a7df81e97b808d9eda7451d7af64d672e0c2923af5ecc6a
description: Help reps spend even less time on data entry. Einstein Automated Contacts uses email and event activity to find new contacts and opportunity contact roles to add to Salesforce. Choose whether Einstein suggests the new data, which reps can add with just a couple of clicks, or adds it automatically.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Enable Einstein Automated Contacts

Help reps spend even less time on data entry. Einstein Automated Contacts uses email and event activity to find new contacts and opportunity contact roles to add to Salesforce. Choose whether Einstein suggests the new data, which reps can add with just a couple of clicks, or adds it automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6910e46">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6910e46 ">To enable Einstein Automated Contacts:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6910e46 ">Customize Application AND Modify All Data</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_important.png)

Important Feature is scheduled for retirement on February 15, 2025. See [Einstein Automated Contacts Retirement](https://help.salesforce.com/s/articleView?id=001790617&type=1&language=en_US).

1. From Setup, enter Assisted Setup in the Quick Find box, and then select **Assisted Setup** under Einstein Sales.
    
    The Sales Cloud Einstein setup page shows all the steps you need for Sales Cloud Einstein deployment, including how to assign Einstein to users.
2. Click **Set Up** next to Einstein Automated Contacts.
3. On the Setup page, enable the types of data you want to suggest to users.
4. Select whether you want Einstein to automatically add new data or suggest it to users.
    
    Suggestions appear in the Einstein Insights component, so make sure that the Assistant component was added to the Home page and the Einstein Insights component was added to account and opportunity Lightning pages.
5. Make sure users have proper access to accounts, contacts, and opportunities.
    
    To add or decline contact suggestions, users need edit access on accounts. To add or decline opportunity contact role suggestions, users need edit access on opportunities, and read or edit access on contacts.
6. Make sure users have proper field-level security for the Lead Source field on contacts. The Lead Source field is used to create the Added By Einstein list view.
7. To avoid errors when contacts are created, make sure that:
    
    - All required contact fields have a default value.
    - Einstein users have proper field-level security on all standard contact fields.

#### See Also

- [Select Who Can Use Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&release=264.0.0&type=5 "The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.")
- [Einstein Automated Contacts](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_adc.htm&release=264.0.0&type=5 "Spend even less time on data entry. Einstein Automated Contacts uses email and event activity to find new contacts and opportunity contact roles to add to Salesforce. Depending on how your Salesforce admin set up the feature, Einstein suggests the new data or adds it for you.")
- [Considerations for Setting Up Einstein Automated Contacts](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_adc_considerations.htm&release=264.0.0&type=5 "Before setting up Einstein Automated Contacts, consider these requirements, limitations, and nuances.")
- [Contact Fields](https://help.salesforce.com/s/articleView?id=sales.contacts_fields.htm&type=5&language=en_US)
- [Field Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)