---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 156c114eba7c732042630888ab2b4a29469f3fb40fba4bb4dc6aa7ab5a09b0b6
title: Run a Data Processing Engine Definition from the Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_definition_run_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_definition_run_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3c5000270976ee3f0916b7e517538e2a5e3d3c6e7d2b23c7e36615b64bb950
description: Run or test an active Data Processing Engine definition at any time from the builder. When running a definition from the builder, you can provide input variable values that are used only for that run. You can run the definition in a debug mode to save additional information about the definition’s run.
products:
  - Cross Cloud
release: "264"
---
# Run a Data Processing Engine Definition from the Builder

Run or test an active Data Processing Engine definition at any time from the builder. When running a definition from the builder, you can provide input variable values that are used only for that run. You can run the definition in a debug mode to save additional information about the definition’s run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12939e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12939e63 ">To open and run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12939e63 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

You can’t start two runs of a definition with the same input variable values simultaneously. If your definition doesn’t contain input variables, you can't start two simultaneous runs.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_warning.png)

Warning When you start multiple simultaneous runs, make sure that the runs don't process the same data multiple times and write back duplicate results, or overwrite another run's results.

After a definition is run from the builder, you can track its progress and debug results.

## Run Definitions from Builder with CRM Analytics Runtime

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Open an active definition that you want to run.
3. Click **Run Definition**, then click **Next**.
4. Select the debug modes that you want to use for the run:
    - Save Recipe and its Output Records
    - Save Count of Node Records
    - Save Node Output Without Writing Back Results.
5. If you select only the Recipe and its Output Records as the debug mode:
    1. Click **Next**.
    2. Enter the input variable values that you want to use for the run.
    3. Click **Run Definition**.
6. If you select Save Count of Node Records as one of the debug modes:
    1. Click **Next**.
    2. Enter input variable values that you want to use for the run and click **Next**.
    3. Select up to 20 transformation nodes for which you want to get an output record count.
    4. Click **Run Definition**.
7. If you select Save Node Output Without Writing Back Results as one of the debug modes:
    1. Click **Next**.
    2. Enter input variable values that you want to use for the run and click **Next**.
    3. Select Data Source nodes for which you want to use a specific set of source records and enter the IDs of up to 5 records for each selected node.
    4. Click **Next**.
    5. Select up to 20 transformation nodes for which you want to get an output record count.
    6. Click **Run Definition**.

## Run Definitions from Builder with Data 360 Runtime

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Open an active definition that you want to run.
3. Click **Run Definition**, then click **Next**.
4. To run the definition with the Save Count of Node Records debug mode:
    1. Select **Show output record count for nodes**.
    2. Select the transformation nodes for which you want output record count.
5. Click **Run Definition**.