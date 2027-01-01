---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2404aee90281851f15672877209766e141540f10674fdc8e3c7d15d068f5301
title: Create Units of Measure for Health Care Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_units_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_units_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1fa937ead09ac6d0fc1bbd720e3ed1abf49e7cb1c48734240b68dfc54f2d592
description: Define units of measure to use with code sets for monitoring healthcare metrics. For example, to monitor a patient’s amount of exercise, create a unit of measure called Hours Per Week.
products:
  - Health
release: "264"
---
# Create Units of Measure for Health Care Metrics

Define units of measure to use with code sets for monitoring healthcare metrics. For example, to monitor a patient’s amount of exercise, create a unit of measure called Hours Per Week.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157355e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157355e66 ">To create Units of Measure records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157355e66 ">Edit on UnitOfMeasure</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Units of Measure**.
2. Click **New**.
3. Enter a name for Unit of Measure, for example, Hours Per Week.
4. Enter a description to help end users understand when to choose this unit of measure.
5. Add a unit code. For example, weekly hours.
6. Select a Type of measurement.
7. Save your changes.
8. Repeat these steps for all other units of measure.