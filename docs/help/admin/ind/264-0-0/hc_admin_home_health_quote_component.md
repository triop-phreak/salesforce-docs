---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5182267d4c68a882f75fb124977bc88cafdebf521304ac57ff86c62a47c96747
title: Set Up the Home Health Quote Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_quote_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quote_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39daa030f6963f596d929e0b05a03260afa0b9b1925355991f828bb1e29f5503
description: Place the Home Health Quote Lightning component on the Person Account record pages. Care coordinators can then create quotes, and schedulers can schedule home visits for approved quotes.
products:
  - Health
release: "264"
---
# Set Up the Home Health Quote Component

Place the Home Health Quote Lightning component on the Person Account record pages. Care coordinators can then create quotes, and schedulers can schedule home visits for approved quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213755e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213755e62 ">To update pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213755e62 ">
              <p>Health Cloud Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On a person account record, from the Setup menu, select **Edit Page**.
2. Place the Home Health Quote component at an appropriate spot.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend that you create a tab to place this component on.
3. Save your changes.
4. Click **Activation**.
5. To set the person account record page as the default page for the Home Health app:
    1. Click **App Default**, and click **Assign as App Default**.
    2. Select **Home Health**, and click **Next**.
    3. Select **Desktop**, and click **Next**.
6. Save your changes.