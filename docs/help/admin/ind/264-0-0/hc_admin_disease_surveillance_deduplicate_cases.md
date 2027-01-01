---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0a8fefea3949c54bf933063317890faac849a34827e39ee75a820dab0b3fd31
title: Set Up Public Health Case Deduplication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_deduplicate_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_deduplicate_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdc5b4516798a445d863540fa94e590ddfb6d3cfd719f4bdee49b91a86080abc
description: Help your users manage public health responses efficiently by maintaining clean and accurate data. To resolve duplicate public health case records, turn on Deduplication of Disease Surveillance Records in Setup. Unify your data across systems by enabling Data 360. Then, install the required data kits and configure the Identify and Resolve Duplicate Disease Cases flow. Finally, embed the flow on the case record page.
products:
  - Health
release: "264"
---
# Set Up Public Health Case Deduplication

Help your users manage public health responses efficiently by maintaining clean and accurate data. To resolve duplicate public health case records, turn on Deduplication of Disease Surveillance Records in Setup. Unify your data across systems by enabling Data 360. Then, install the required data kits and configure the Identify and Resolve Duplicate Disease Cases flow. Finally, embed the flow on the case record page.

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
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46286e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46286e80 ">To use Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46286e80 ">Data Coud Architect and Data Cloud User permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46286e80 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46286e80 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Before you start setting up deduplication for public health cases, make sure that you complete these prerequisites.

- [Enable person accounts.](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_person_account_in_salesforce.htm&language=en_US)
- [Create a Public Health Case record type for Case.](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US) This is the record type that's configured for deduplication in the flow. You can also create your own record type and configure it as the RecordType constant in the flow.

1. From Setup, in the Quick Find box, enter Public Health Settings and select **Public Health Settings**.
2. Turn on **Deduplication of Disease Surveillance Records**.
3. [Turn on Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US)
4. To access the Unified Public Health Case data model object (DMO), data streams, data lake objects, and data transforms, deploy the HealthCloud Administration, HealthCloud Clinical, and Disease Surveillance data kits.
    
    1. From Data Cloud Setup, in the Quick Find box, enter Data Kits and select **Data Kits**.
    2. Find and select **HealthCloud Administration**.
    3. Review the contents of the data kit, then click **Data Kit Deploy**.
    4. Select a data space and enter your org ID.
    5. Click **Deploy**.
    6. Repeat these steps for the HealthCloud Clinical and then the Disease Surveillance data kits.
    
    Make sure to deploy the HealthCloud Administration data kit first, followed by the HealthCloud Clinical data kit and finally, the Disease Surveillance data kit. The Health Cloud data kits contain components used in the Disease Surevillance data kit.
    
    Select the same data space for all three data kits.
5. Review the Public Health Case Unification batch data transform and the Unified Public Health Case DMO. Schedule the batch data transform as required.
6. Clone and configure the deduplication flow.
    1. From Setup, in the Quick Find box, enter Flows and select **Flows**.
    2. Find and select Identify and Resolve Duplicate Disease Cases.
    3. Verify that all the flow elements and attributes are configured correctly.
    4. Click **Save As**.
    5. Enter a name and description for the flow.
    6. Save your changes and activate the flow.
7. [Add the Identify and Resolve Duplicate Disease Cases flow to the case record page.](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US)