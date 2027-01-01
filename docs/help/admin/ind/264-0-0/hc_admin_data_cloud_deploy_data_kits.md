---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b8a464d4c7432603f7d4f3a607d923c5dbe101bbd1304ed7e189eebedf958cb
title: Deploy Health Cloud Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_data_cloud_deploy_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_data_cloud_deploy_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa9b4b52a6aa46ab574bcad1a37ea891a6e261acb5b3bc9192b15e5c5c2d850
description: Deploy the Health Cloud data kits to access data streams, data lake objects, and data transforms built specifically for healthcare use cases.
products:
  - Health
release: "264"
---
# Deploy Health Cloud Data Kits

Deploy the Health Cloud data kits to access data streams, data lake objects, and data transforms built specifically for healthcare use cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Data 360</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149656e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">To deploy data kits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">To access Disease Surveillance data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">Disease Surveillance permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">To access HealthCloud Administrative, HealthCloud Clinical, and Participant Enrollment
              data kits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">HealthCloudAddOn add-on license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">To access Utilization Management data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">To access HealthCloud Provider data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149656e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Before you deploy the data kits, make sure you have [person accounts enabled](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_person_account_in_salesforce.htm&type=5&language=en_US) and [Data 360 turned on and configured](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&type=5&language=en_US) in your org.

1. From Data Cloud Setup, in the Quick Find box, enter Data Kits and select **Data Kits**.
2. Find and select **HealthCloud Administrative**.
3. Review the contents of the data kit, then click **Data Kit Deploy**.
4. Select a data space and enter your org ID.
5. Click **Deploy**.
6. Repeat these steps for the HealthCloud Clinical, HealthCloud Provider, HealthCloud Care Management, Health Engagement, Utilization Management, Disease Surveillance, and Participant Enrollment data kits.
    
    Install the HealthCloud Administrative, HealthCloud Clinical, and HealthCloud Provider data kits before you install feature-specific data kits.
    
    To access the Disease Surveillance data kit, turn on the Disease Surveillance setting and then the Deduplication of Disease Surveillance Records setting from the Public Health Settings page in Setup.
    
    To access the Utilization Management data kit, turn on the Utilization Management for Payers App setting and follow the Data Cloud One guided setup in the Utilization Management Settings page in Setup.