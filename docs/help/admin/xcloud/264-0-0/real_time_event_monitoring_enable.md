---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb631bfbde3681c6c3a898516812d35461b6cba05e09e0e634ff8da7c5b8552a
title: Enable Access to Event Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3270f1ab4477476e750d86cdbbf58cd910393224ed7d388078d031d5fc1cc260
description: You can set user access to Event Monitoring through profiles and permission sets.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable Access to Event Monitoring

You can set user access to Event Monitoring through profiles and permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
              Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
                subscriptions.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106932e69">
              User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">To view events:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">View Real-Time Event Monitoring Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">To view transaction security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">To create, edit, and manage transaction
              security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106932e69 ">Customize Application and Modify Transaction
              Security Policy</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note These permission sets govern all Event Monitoring events including event log files and event log objects.

1. Do one of the following.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a permission set or profile.
3. Depending on whether you’re using permission sets or profiles, do one of the following.
    
    1. In permission sets or the enhanced profile user interface, select a permission. In the Find Settings dialog box, enter View Real-Time Event Monitoring Data. Click **Edit**, select the option, and click **Save**. Repeat these steps for the Customize Application permission.
    2. In the original profile user interface, select a profile name, and then click **Edit**. Select **View Real-Time Event Monitoring Data**, **View All Data**, and **Customize Application** if you plan to create transaction security policies. Click **Save**.
    
    In addition to enabling Real-Time Event Monitoring, set user permissions to Real-Time Event objects. Real-Time Event Monitoring objects sometimes contain sensitive data.