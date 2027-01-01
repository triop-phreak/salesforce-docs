---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e8deddd0012bca2ea521683d5041ed4e84675ea6437f3df3a56bd8b9396dc20
title: Add the Benefit Application Review Guided Flow to the Individual Application Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_add_caseworker_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_add_caseworker_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa0f7406a312c3ea9a49c4eae10239d6ffdc32114688631d186be1ca71d898e2
description: Add the benefit application review guided flow to the individual application page so that caseworkers can use the flow to process applications.
products:
  - Public Sector
release: "264"
---
# Add the Benefit Application Review Guided Flow to the Individual Application Lightning Record Page

Add the benefit application review guided flow to the individual application page so that caseworkers can use the flow to process applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36048e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36048e63 ">To edit Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36048e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Individual Applications**, and then select a record.
2. Click ![The Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
3. From the Standard section of the Components pane, drag **Omniscript** onto the page canvas.
4. In the Properties pane, for Type, select **BenefitManagement**. For Subtype, select **CaseworkerGuidedFlow**.
5. Under Set Component Visibility, click **Add Filter**.
    1. For Filter Type, select **Advanced**.
    2. For Field, click **Select**.
    3. In the Select field window, click ![Dropdown menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Record** | **Record Type** | **Record Type Name**.
    4. Click **Done**.
    5. For Operator, select **Equal**.
    6. For Value, enter Benefit\_Assistance.
    7. Click **Done**.
6. Save your changes and activate the page.