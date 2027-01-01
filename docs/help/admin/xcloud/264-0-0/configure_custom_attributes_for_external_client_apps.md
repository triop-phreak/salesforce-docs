---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ac6491fedddd1cebd6ae331a03f76bae66bf197e23535626ab7512015eac618
title: Configure a Custom Attribute for External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_custom_attributes_for_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_custom_attributes_for_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08d971eb8704e5fc5aaeaeb7131f663d2e23bb70ed77e528899e59c901bf8ce4
description: Create custom attributes to capture useful and unique information. With custom attributes, you can get more information about a user’s identity such as an address or job title. Configure custom attributes for your external client app in the Policies tab.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure a Custom Attribute for External Client Apps

Create custom attributes to capture useful and unique information. With custom attributes, you can get more information about a user’s identity such as an address or job title. Configure custom attributes for your external client app in the Policies tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42170e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42170e49 ">To configure custom attributes</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42170e49 ">View all External Client Apps, view their settings, and edit their policies</td>
          </tr>
        </tbody>
      </table>

You can add up to 128 attributes. Each new attribute must have a unique key and must use an available field.

Each custom attribute must have a unique key and must use an existing field. For example, assign a key name, such as country and insert the field $Organization.Country. When using OAuth, attributes are available as a `custom_attributes` object in the user’s Identity URL.

1. From Setup, in the Quick Find box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. From the actions list for the external client app, select **Edit Policies**.
3. In the Custom Attribute section of the Policies page, click the add icon.
4. In the cell beneath Key, select the edit icon, and then enter a unique key.
5. In the cell beneath Value, select the edit icon, and then enter an available field.
6. Save your changes.