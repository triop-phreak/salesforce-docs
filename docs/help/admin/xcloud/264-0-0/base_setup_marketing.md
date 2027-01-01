---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ae619859287d2d4bf7c8e53c28e84c5ca39976777d8f5563128a28f9d13d0f5
title: Set Up Marketing for Salesforce Foundations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/base_setup_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.base_setup_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ae90467d7446a565e4387bd96df56851ef6abb92ebe357c3ad5ed63dacc112
description: Configure the required email settings and give users access to the Marketing app.
products:
  - Cross Cloud
release: "264"
---
# Set Up Marketing for Salesforce Foundations

Configure the required email settings and give users access to the Marketing app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_editions.htm&amp;release=264.0.0&amp;type=5" title="Salesforce Foundations is included in supported editions of select Salesforce Clouds. This topic provides information about the editions and Clouds that support Foundations.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d973e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d973e38 ">To set up Data Cloud, set up Marketing, and add workspace contributors:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d973e38 ">Permissions vary by task. Verify the permissions required in related Salesforce
              documentation.</td>
          </tr>
        </tbody>
      </table>

Before you send marketing emails, make sure that your leads and contact records include an opt-in, opt-out status in the Privacy Consent Status field. If you prefer to use permission sets instead of permission set groups, assign the Marketing Starter App and Marketing Manager permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/images/icon_note.png)

Note To turn on marketing settings on the Salesforce Foundations setup page, first make sure your email is verified. Typically, you verify your email address in the Salesforce sign-up process. To check your email verification status, go to the Advanced User Details page and find the Email field.

1. Verify Data Cloud setup.
    
    Data Cloud powers tools for managing consent data and creating targeted audiences for campaigns. See [Set Up Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.base_setup_data_cloud.htm&release=264.0.0&type=5 "After the required products for Salesforce Foundations are added, you’re ready to set up Data Cloud for Salesforce Foundations.").
2. Configure required email settings and grant users access to the Marketing app.
    
    See [Set Up Marketing](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_marketing.htm&type=5&language=en_US).
3. To visualize data through Tableau in the Marketing app, install and configure the Marketing Performance app after provisioning is complete for Marketing Settings.
    1. From Advanced Setup, in the Quick Find box, enter and select **Marketing Performance**.
    2. To install Marketing Performance, click **Install**.
    3. Assign the Tableau Next Limited Consumer permission set to give users access to the Marketing Performance app. See [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US) for more detailed instructions.
4. To evaluate and score contacts and leads based on how likely they are to respond to your marketing, configure People Scoring.
    1. From Advanced Setup, in the Quick Find box, enter and select **Scoring Models**.
    2. Configure and publish your rules. See [People Scoring](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_parent.htm&type=5&language=en_US) for a deeper dive into scoring rules.
5. Assign users a workspace contributor role so they can create content.
    
    See [Add Workspace Contributors](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_workspace.htm&type=5&language=en_US).
6. Set up integrations and give users access to manage landing pages and forms.
    
    See [Set Up Landing Pages and Forms](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_landing_pages_forms.htm&type=5&language=en_US).

After you set up Marketing for Salesforce Foundations, review [Included Features in Salesforce Foundations](https://help.salesforce.com/s/articleView?id=xcloud.base_features.htm&release=264.0.0&type=5 "Explore the features that come with Salesforce Foundations.") and corresponding Salesforce documentation.

#### See Also

- [Marketing Considerations](https://help.salesforce.com/s/articleView?id=xcloud.base_considerations_marketing.htm&release=264.0.0&type=5 "Marketing for Salesforce Foundations gives you access to tools that help you collect, track, and store consent data.")