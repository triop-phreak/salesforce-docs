---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e578c37500b8581d62b78851e0465431fb3507c0bf87cf99bd46414458b81f0
title: Set a Rules Method for Transformation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_transform_rule_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_transform_rule_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964386ef6978916be581c0303275572cddb05e8a34de26f3d557b6ffb0807aea
description: Rules run according to the Rules Method, which determines the type of the data the rules apply to. By default, the platform uses the Run Rules on New Data Only method, running rules on all the data uploaded to the workspace after the rule is created. The Rules Method affects all the workspace's transformation rules.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set a Rules Method for Transformation Rules

Rules run according to the Rules Method, which determines the type of the data the rules apply to. By default, the platform uses the Run Rules on New Data Only method, running rules on all the data uploaded to the workspace after the rule is created. The Rules Method affects all the workspace's transformation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94658e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94658e38 ">To set the rules method:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94658e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note This feature is a legacy feature and is only available if you’ve used it in the past. It’s highly recommended you use the Harmonization Center instead.

1. On the Connect & Mix tab, select **Harmonization Center,** and then **Transformation Rules**.
2. From the toolbar, click **Rules Method**.
3. Define what happens the next time rules are executed.
4. To set all rules to run immediately, from the toolbar click **Run Rules**.