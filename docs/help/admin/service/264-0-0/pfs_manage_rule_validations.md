---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22551671189df954167a8e794a9215eeeee1de4d2f6b6f0160d8140408059595
title: Manage Rule Validation Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_manage_rule_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_manage_rule_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba4c76573dff0acda9afbd67baea393e3d9292a9c3536e0820e65866269fec5
description: Set how often rules are checked for violations, and what triggers automatic rule validation checks.
products:
  - Field Service
release: "264"
---
# Manage Rule Validation Checks

Set how often rules are checked for violations, and what triggers automatic rule validation checks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114865e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e72 ">To enable dispatchers to check rules manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e72 ">
              <p>Custom permission sets:</p>
              <ul>
                <li>Field Service Dispatcher Permissions</li>
                <li>Field Service Dispatcher License</li>
              </ul>
              <p>Custom permissions:</p>
              <ul>
                <li>Enable Check Rules - All Services</li>
                <li>Gantt and List - Enable Check Rules</li>
                <li>Gantt and List - Enable Bulk Check Rule</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab. Then, click **Dispatcher Console UI** | **Gantt Configurations**.
2. Under **Rules Validations**, configure the following settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114865e160">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114865e163">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e160 ">Validate rules after indirect Gantt updates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e163 ">If this option is selected, any indirect Gantt updates not made by the dispatcher
                  trigger rule violation calculation.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e160 ">Rule Validation Frequency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114865e163 ">
                  <ul>
                    <li><strong class="uicontrol">On Demand</strong>: Check rules only when initiated manually by the
                      dispatcher. The dispatcher initiates rule validation for single or multiple service
                      appointments using the right-click menu on the Gantt chart or appointment list. The
                      Check Rules button is used to initiate rule validation for all loaded data appearing on
                      the Gantt chart and appointment list. This setting is the default for Salesforce orgs as
                      of Summer ’21.</li>

                    <li><strong class="uicontrol">After Direct Gantt Updates</strong>: Check rules after every update
                      initiated by the dispatcher on the Gantt. Updates include scheduling by drag and drop,
                      unscheduling a service appointment, or adding, removing, or modifying a Resource
                      Absence.</li>

                    <li><strong class="uicontrol">Always</strong>: Check rules after every operation. This setting is the
                      default for Salesforce orgs before Summer ’21.</li>

                  </ul>
                  <p>If you set the frequency to After Direct Gantt Updates or to Always, rule validation
                    checks are triggered after these updates only.</p>
                  <ul>
                    <li>When you update the Scheduled Start or Scheduled End fields of a service appointment,
                      or when you update the Service Resource or Estimated Travel Time fields of an assigned
                      resource associated with the service appointment.</li>

                    <li>When you update the Scheduled Start or Scheduled End fields of an absence, or when
                      you update the Service Resource or Estimated Travel Time fields of an assigned resource
                      associated with the absence.</li>

                    <li>When you unschedule or delete a service appointment, an assigned resource, or an
                      absence.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Set Custom Permissions for Field Service](https://help.salesforce.com/articleView?id=service.pfs_custom_permissions.htm&type=5&language=en_US)
- [Check Rule Violations on the Gantt](https://help.salesforce.com/articleView?id=service.pfs_violations.htm&type=5&language=en_US)
- [Get Rule Violation Analytics for Field Service (Beta)](https://help.salesforce.com/s/articleView?id=service.pfs_rule_violation_analytics_parent.htm&release=264.0.0&type=5 "Understand the root causes of rule violations in manual scheduling, such as geographical imbalances or skill gaps, and make data-driven decisions by analyzing trends and patterns.")