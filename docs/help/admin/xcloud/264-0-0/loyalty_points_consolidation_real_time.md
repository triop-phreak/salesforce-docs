---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c03618ed08093afde1610173ef1e38aa92319f8f9585f9928fa11786929b3117
title: Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Real Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_points_consolidation_real_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_points_consolidation_real_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3de8a1a155f742639665e09802e78c692a54277d8b74a51086666576d75789e2
description: You can consolidate members’ fixed-type, non-qualifying points as soon as they’re credited to members.
products:
  - Loyalty Management
release: "264"
---
# Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Real Time

You can consolidate members’ fixed-type, non-qualifying points as soon as they’re credited to members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60855e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60855e72 ">To enable consolidation of member points:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60855e72 ">
              <ul>
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Consolidate members’ fixed non-qualifying points in real time.

After you turn on the setting, two template Data Processing Engine definitions are added to the org.

After you enable the setting, clone and run one time Aggregate Fixed Non-Qualifying Points in Expiration Ledgers Data Processing Engine definition. The definition ensures that the points credited to members before the setting was turned on, are consolidated in the Loyalty Aggregated Point Expiration Ledger object.

To expire member points, clone the Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers Data Processing Engine definition. Use a scheduled flow to run definition is run based on your non-qualifying currency’s points expiration model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note

When real-time consolidation is enabled, if the number of active aggregate loyalty ledgers available for the member and currency combinations specified in a request exceeds 10,000, the request will fail. To prevent this issue, use smaller requests or [consolidate members’ fixed non-qualifying points in batches](https://help.salesforce.com/s/articleView?id=xcloud.enable_points_consolidation.htm&release=264.0.0&type=5 "You can choose to consolidate member points in batches. After points are credited to members, you can run a Data Processing Engine definition to consolidate members’ fixed-type, non-qualifying points. You can run another Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. When you enable this setting, the system adds two template Data Processing Engine definitions to your org.").

For example, if you submit a [Transaction Journals Execution API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_loyalty_program_realtime.htm) request containing 40 transaction journals, each with a unique member and currency combination that maps to 500 active aggregate loyalty ledgers, the system will try to process 20,000 ledgers simultaneously. Because the number of ledgers exceeds the 10,000 limit, the request fails. To prevent this, split the payload into two separate requests of 20 transaction journals each.

#### See Also

- [_Knowledge Article_: Understanding and Resolving Member Point Balance and Aggregation Records Discrepancies](https://help.salesforce.com/s/articleView?id=005224326&type=1&language=en_US)