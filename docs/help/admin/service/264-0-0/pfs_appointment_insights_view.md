---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31d9ead38d3b66d852ab6192f82d4ffc5e9a93af5f06b5822622ad1a09451826
title: Run Appointment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_appointment_insights_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_appointment_insights_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a23fb0eff9edb503b52ddc705259dcdffb0340ec6000a28710632882c949b765
description: Run Appointment Insights to view the work rules that limit the scheduling options of a service appointment during optimization and to follow the recommended actions to relax those rules. You can also view potential time slots within the service appointment’s horizon dates that can become available for scheduling.
products:
  - Field Service
release: "264"
---
# Run Appointment Insights

Run Appointment Insights to view the work rules that limit the scheduling options of a service appointment during optimization and to follow the recommended actions to relax those rules. You can also view potential time slots within the service appointment’s horizon dates that can become available for scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67755e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67755e69 ">To view Appointment Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67755e69 ">Read on Field Service objects</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and select **Service Appointments**.
2. On the Service Appointments list view, click the service appointment record and then click the **Appointment Insights** tab.
3. For Scheduling Policy, select a policy to check.
4. To view the information, click **Run**.
5. In the Rule Violations and Recommendations section, qualify time slots and candidates for scheduling by taking one of these actions.
    - To view time slots that can become available for scheduling if you relax a work rule, click **Show Slots**. The potential slots for that work rule are highlighted in the Potential Slots section.
    - To open the work rule record, click **Open Rule**. From the work rule record, you can modify the work rule’s settings to qualify more time slots for scheduling.
    - To open a relevant help article, click **Tell Me More**. In some cases, you must change the resource’s territory membership, availability, skills, and more to qualify more time slots for scheduling. The articles explain how to make these changes and the impact they can have on the service appointment’s scheduling.
6. In the Potential Slots section, hover over a time slot to see the work rules that prevent the scheduling of the slot and the number of candidates that can become available when you relax the work rules. This section shows fixed 4-hour time slots across the day.