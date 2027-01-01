---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54caa33dd4d3b49898dd564f8138808e8e0592fd0d2b6133cd6086c117b08c0e
title: Add Quick Send Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_quick_send_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_quick_send_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa522b3f5c97f18d3b4c57dd344693fd2f52492fb62e80dc31d6a52005cbfaeb
description: To help your business users send a single email to a part of their book of business, add one or more of the Distributed Marketing Quick Send components to their experience.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add Quick Send Components

To help your business users send a single email to a part of their book of business, add one or more of the Distributed Marketing Quick Send components to their experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6825e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6825e38 ">To create, customize, or publish an experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6825e38 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, click **Home**.
2. Click **\+ New Page**.
3. Click **Object Pages**.
4. Select an object using the following table, and click **Create**. Then, drag on the corresponding Quick Send component.
    
    | Quick Send Workflow | Object | Quick Send Component |
    | --- | --- | --- |
    | Quick Send from Contacts, Leads, and Accounts | Contact, Lead, or Account | MCDM Quick Send Message |
    | Quick Send from Cases | Case | MCDM Quick Send Message |
    | Quick Send from Quick Send Message Record | Quick Send Message | MCDM Quick Send Audience |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Quick Send from List Views and Quick Send from Opportunity Records aren’t supported in Experience Cloud experiences.

#### See Also

- [Quick Send Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_up_quick_send.htm&release=264.0.0&type=5 "Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.")