---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a53eceeb4420ef0f13c29f4e38a46b4ed989f13b20ca309a125b25cda0424c5f
title: Apply Advanced Restore Filters in Salesforce Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_advanced_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_advanced_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17e63b7df3edfa9160ada992d107f5d66d987be64691ceb7f61ad14782e92a1c
description: Refine your search beyond the required filters and return a targeted set of records by selecting an object and setting filter conditions. You can process records that meet all conditions, any condition, or a custom arrangement of conditions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Apply Advanced Restore Filters in Salesforce Backup

Refine your search beyond the required filters and return a targeted set of records by selecting an object and setting filter conditions. You can process records that meet all conditions, any condition, or a custom arrangement of conditions.

1. From the Restore & Export tab, after you select the required filters for your search, click **Advanced Filters**.
2. Under Filter Conditions, select the conditional logic that you want to use to return a set of records that match those conditions.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66545e56">Conditional Logic</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66545e59">Function</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66545e62">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e56 "><strong class="uicontrol">When All Conditions Are
                    Met</strong></td>

                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e59 ">Applies your filter to records that meet all set
                  conditions.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e62 ">Set a condition that the Account Source equals
                  <kbd>Web</kbd>, and set another condition
                  that the Created Date equals <kbd>January
                    1</kbd>. If a record’s source is Web and the
                  record was created on January 1, then the record version
                  appears in the search result.
                </td>

              </tr>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e56 "><strong class="uicontrol">When Any Condition Is Met</strong></td>

                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e59 ">Applies your filter to records that meet any of the
                  conditions you set. </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e62 ">Set a condition that the Account Source equals
                  <kbd>Web</kbd> and another condition that
                  the Created Date equals <kbd>January 1</kbd>. If
                  a record’s source is the Web or the record was created on
                  January 1, the record version appears in the search
                  result.
                </td>

              </tr>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e56 "><strong class="uicontrol">Custom</strong></td>

                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e59 ">Applies your filter according to the boolean condition
                  logic that you enter.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d66545e62 ">
                  <p>Set the first condition as the Account Source equals
                    <kbd>Web</kbd>, the second condition as
                    the Created Date equals <kbd>January
                      1</kbd>, and the third condition as the Primary
                    field equals <kbd>True</kbd>. Then set the
                    conditional logic to capture your set combination of
                    these conditions, such as <kbd>(1 OR 2) AND
                      3</kbd>.
                  </p>
                  <p style="margin-bottom:0;">You can also filter for records that don’t meet a certain
                    condition by adding <kbd>!</kbd> in your
                    conditional logic. For example, <kbd>(1 OR 2) AND
                      !3</kbd> filters for records that meet either
                    condition 1 or 2 and don’t meet condition 3. </p>
                </td>

              </tr>
            </tbody>
          </table>
3. Click **Add a Condition**, and then select values for the Object, Operator, and Criteria fields.
    
    ![Example of an advanced restore filter where any condition is met](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/backup_restore_advanced_filters_example.png)
4. When you’re finished adding filter conditions, click **Apply**.

You’re ready to view the record set from your backup that matches your advanced filter conditions.