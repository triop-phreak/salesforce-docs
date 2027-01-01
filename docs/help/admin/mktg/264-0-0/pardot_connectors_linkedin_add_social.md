---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b76d6b34c9882d066004850a790fdfa8044e44482ef18307d50cd7176ae08ec
title: Add the LinkedIn Social Posting Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_connectors_linkedin_add_social.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_linkedin_add_social.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d7a906b7f6c6191c99a60bc720b5893d48411a3423cf43ca65fb0751cf18a87
description: The LinkedIn social posting connector posts to individual accounts and company pages, but not LinkedIn Groups. Choose where you want to post during setup. You can have as many LinkedIn social posting connectors as you want.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the LinkedIn Social Posting Connector

The LinkedIn social posting connector posts to individual accounts and company pages, but not LinkedIn Groups. Choose where you want to post during setup. You can have as many LinkedIn social posting connectors as you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67091e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67091e56 ">To add a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67091e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Log out of LinkedIn.
2. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
3. Click **\+ Add Connector**.
4. In the Social Posting Connectors section, click **LinkedIn**.
5. Click **Create Connector**.
6. In the Status column, click **verify now**.
7. Log in to the account that you want to use. If it’s a company page, log in as the company page owner.
8. Click **Authorize app**.
9. Save the connector.

If you already have personal account connectors set up, reverify them to post to a company page. Then, users can post to LinkedIn from the Social page. To prevent service disruptions, reverify the LinkedIn connector every 60 days.

#### See Also

- [Create Social Posts](https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_create_social_post.htm&release=264.0.0&type=5 "Social posting tools help you manage and post content on Facebook and LinkedIn.")