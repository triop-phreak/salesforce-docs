---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ed9190c554bfc1e792014a75545ee09677a2a6c24bd7b3c1d5b686cc76d794
title: Create Transformation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_transform_rule_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_transform_rule_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85a03329f7be4b1aac4481f5aceb6327ae6ed106191352ee1b1bca778c48068c
description: Create a transformation rule to set a value of a specific attribute, for example whenever the Campaign Key is set to 1234, the Campaign Type is set to Search.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create Transformation Rules

Create a transformation rule to set a value of a specific attribute, for example whenever the Campaign Key is set to 1234, the Campaign Type is set to Search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67946e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67946e38 ">To create transformation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67946e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note This feature is a legacy feature and is only available if you’ve used it in the past. It’s highly recommended you use the Harmonization Center instead.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Transformation rules aren’t case-sensitive.

1. On the Connect & Mix tab, select **Harmonization Center**, and then **Transformation Rules**.
2. Click **New**.
3. In the **General** section enter the rule’s name.
4. To save the rule and not activate it, clear **Enabled**.
5. Select the dimension the rule is based on. The configuration options change according to the type you select.
6. If you have several rules that apply to the same field, set the order to determine which rule runs first. Create a rule. For example, when campaign name equals 1234.
    1. Select the dimension the rule is based on.
    2. Set the operator, for example contains.
    3. Enter the value. Click **Add**.
7. Set the configuration settings to tell the platform what to do when the field is found and how to change its value.
8. Select the dimension the extracted values are affiliated to.
9. Set the value. There are two options.
    
    **To**: Sets a static value. For example, when the data stream name contains 123, set the campaign name to search.
    
    ![rule configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_rule_configuration.png)
    
    **Extract Value From Pattern**: Extracts the value from a specific position in a pattern. For example, when the campaign name equals 123, set the campaign name to the value that’s extracted from the second position of the data stream dimension.
    
    ![pattern configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_pattern_configuration.png)
    
    1. Select the dimension the rule is extracting from.
    2. Enter the delimiter.
    3. Enter the position you’re extracting from.
10. Save your work.