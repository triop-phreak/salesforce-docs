---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05419ba16774db8a987a5b65d5fcacb39cf9f275ce614101f790a0b255c066d
title: Run Territory Management Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_management_batch_jobs_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aed7f677d59c05f7abcb9581fab566a887613c4cae30a54912b74db21138096e
description: Automate the processing of large record volumes by running the Align Account to Territory, Align Zip to Territory, and Align Brick to Territory batch Apex jobs from the Admin Console. You can track their status and terminate them from setup as needed.
products:
  - Life Sciences
release: "264"
---
# Run Territory Management Jobs

Automate the processing of large record volumes by running the Align Account to Territory, Align Zip to Territory, and Align Brick to Territory batch Apex jobs from the Admin Console. You can track their status and terminate them from setup as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73105e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73105e64 ">To run territory management jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73105e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

For aligning account to territory, make sure these mappings and records are in place.

- The account's territory mappings is populated as Object Territory Association records, and for the target territory, AssociationCause is set to Territory2Manual.
- The account's IsActive field is set to true, the account has a related healthcare provider record, and the healthcare provider's IsPrimaryProvider field is set to true.

For aligning zip and brick to territory, make sure these mappings and records are in place.

- Territory Geo Assignment Rules are created. The usage type of these records are set to ZipToTerritory for alligning zip to territory, and BrickToTerritory for alligning brick to territory.
- To run the Align Zip to Territory batch job, make sure that the account's IsActive field is set to true, the account has a related healthcare provider record, and the healthcare provider's IsPrimaryProvider field is set to true.
- To run the Align Brick to Territory batch job successfully, make sure the account's IsActive field is set to true, the account has a related healthcare provider record, and the healthcare provider's IsPrimaryProvider field is set to true.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Territories**, and then select **Territory Management**.
3. Select the batch jobs as per requirements:
    - Align Account to Territory
    - Align Zip to Territory
    - Align Brick to Territory
4. To run the batch job now, click **Run Now**.
5. Select the required territory and its subordinates from the appropriate level in the territory hierarchy.
6. You can drag the slider handle to select the batch size of the job. The default value is 200.
7. Click **Run**.
8. You can schedule the job for later.
    1. Select the frequency from the dropdown. You can run the job:
        
        - **Weekly**, to recur every time on the selected day, by selecting the preferred start time from the dropdown.
        - **Daily** by selecting the preferred start time from the dropdown.
        - **Hourly**, every selected hours, by selecting the hour from the dropdown.
    2. Use the slider handle to select the batch job’s size. The default value is 200.
    3. Save your changes.

You can view the details of the different jobs that run in a table. These include Job Name, Job ID, Job Type, Status, Start Date/Time, Completion Date/Time, and Number of Failures. You can also sort batch jobs in the table by these details.

#### See Also

- [_Salesforce Developer Guide:_ ObjectTerritory2Association](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectterritory2association.htm)