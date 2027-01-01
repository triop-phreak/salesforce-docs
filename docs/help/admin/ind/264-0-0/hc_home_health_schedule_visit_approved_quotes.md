---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101f65a8cda624608eef2983f51d55cd699eea21e34f1f5f1cf90ebb486cb673
title: Schedule Home Visits for Approved Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_schedule_visit_approved_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visit_approved_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e655fb8b505af3abc6bc596a521d20d7c933904848acd34e27674af2da27ce0
description: As a scheduler at the home health agency, you can schedule home visits for approved quotes directly from the Quotes tab. Home visit details are automatically filled from the approved quotes, saving time, enhancing efficiency, and reducing manual errors.
products:
  - Health
release: "264"
---
# Schedule Home Visits for Approved Quotes

As a scheduler at the home health agency, you can schedule home visits for approved quotes directly from the Quotes tab. Home visit details are automatically filled from the approved quotes, saving time, enhancing efficiency, and reducing manual errors.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196293e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196293e62 ">To schedule home visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196293e62 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can schedule visits for approved quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Quote tab, select the approved quote, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png), and select **Schedule Home Visit**.
    
    The New Home Visit window appears with details prefilled from the quote. Also, Home Health creates a clinical service request for the approved quote.
4. Review the prefilled visit details and make any changes, if necessary.
5. [Schedule home visits.](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits.htm&type=5&language=en_US)
    
    Home Health schedules the home visits and assigns care resources to the visits.
    
    Patients can see the scheduled visits on their Home Health portal, efficiently monitor their home visits, and achieve an enhanced healthcare experience.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)