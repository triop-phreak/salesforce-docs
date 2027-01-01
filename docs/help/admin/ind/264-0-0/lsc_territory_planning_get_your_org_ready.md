---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a025bb496e65597c16656ccdaa3697c6516812a4a97d3673b0241db667eec983
title: Get Your Org Ready for Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05548e0cbaa104ccea783a5527a142092aac9336f12c7b773651ef1d12f4bf58
description: Before ​you set up Territory Planning, make sure that you have the required licenses, permissions, Salesforce features, and planning data.​
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Territory Planning

Before ​you set up Territory Planning, make sure that you have the required licenses, permissions, Salesforce features, and planning data.​

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
                Cloud, the Life Sciences Customer Engagement managed package, and these add-on licenses.</p>
              <ul>
                <li>Life Sciences Cloud for Customer Engagement</li>

                <li>AnalyticsQueryServiceForSalesPlanning</li>

                <li>SalesPlanning</li>

                <li>SonicEmbeddedStoreBase</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign the AnalyticsQueryServiceForSalesPlanning, SalesPlanning, and SonicEmbeddedStoreBase add-on licenses to users who access Territory Planning.
2. [Install Sales Planning](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_install.htm&language=en_US).
3. [Enable Sales Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_enable_tm2.htm&type=5&language=en_US).
4. Turn on Person Accounts. For instructions, see the Turn On Person Accounts section in [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&type=5&language=en_US).
5. Turn on State and Country/Territory Picklists. For instructions, see the Turn On Additional Org-Wide Features section in [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&type=5&language=en_US).
6. [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&type=5&language=en_US).
7. [Install the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_install_managed_package.htm&type=5&language=en_US).
8. [Enable Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_enable_admin_console.htm&language=en_US&type=5).
9. Verify that the Healthcare Provider Specialty trigger handler is active. This trigger handler is required for rules that use specialty data. For more information, see [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&type=5&language=en_US).