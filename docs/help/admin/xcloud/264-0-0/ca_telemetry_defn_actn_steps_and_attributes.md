---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8191d18d568ae9e9cc8e2e0cc45d33af6a3c1888ccdd70712677fa6857840ebe
title: Create Telemetry Action Definition Steps and Add Step Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_defn_actn_steps_and_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_steps_and_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad4c3389f9b71895739c11a3ab627d5f6480d5f51688c4dd7a2c5673e5a941fb
description: Create telemetry action definition steps within groups to specify details of the action performed in telemetry action definition for different components. The maximum limit of steps across all groups is 20.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Telemetry Action Definition Steps and Add Step Attributes

Create telemetry action definition steps within groups to specify details of the action performed in telemetry action definition for different components. The maximum limit of steps across all groups is 20.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1896e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1896e72 ">To create and update Telemetry Action Definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1896e72 ">Telemetry Definition and Action Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Telemetry Definition and Action Management**.
2. Go to the Action Definition tab.
3. Open your telemetry definition action record.
4. Click **New Group with Step**.
5. Enter a group name, API name, and label.
6. Enter a Target Component Path.
    - Open the latest version of your telemetry definition from the Latest Version column on the Telemetry Definition Tab.
    - Click **Show enhanced view**.
    - Click on the target component path you want to create an action for.
    - Click on the Copy Path icon from the Component Properties tab.
    - Paste this copied path in the Target Component Path field.
7. Enter your remote end point URL.
8. For operation type, select retrieve or submit based on your action.
9. Click **Next**.
10. Select your telemetry action definition step attributes and enter relevant display labels for them.
11. Save your changes.
    
    Select at least one actuator attribute for a submit operation to save your telemetry action definition step or step group.
12. Click **New Step** to add more steps to your group.