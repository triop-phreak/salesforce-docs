---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da8c2f4c39ffa19a511733ab5da7c8ed0e1684c8e7b1e78e85c2c4ea12387499
title: Configure an Assessment Question Status to Automatically Create a Violation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_create_dynamic_assessment_result.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_create_dynamic_assessment_result.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dd60fbf3d48ef9543dc505adce2beeabf489726fab11eb4fbec6d43fc9b1e3c
description: Configure the Fail picklist value on the Assessment Question Status field to automatically create a regulatory code violation record.
products:
  - Public Sector
release: "264"
---
# Configure an Assessment Question Status to Automatically Create a Violation

Configure the Fail picklist value on the Assessment Question Status field to automatically create a regulatory code violation record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11542e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11542e63 ">To change picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11542e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Inspection assessment indicators capture the inspector’s responses to assessment indicator definitions. They connect assessment tasks (the tasks or questions in an inspector’s checklist) with assessment indicator definitions (the criteria the inspector uses to evaluate code compliance).

The Assessment Question Status field on the Inspection Assessment Indicator object denotes the compliance findings of an assessment indicator definition. By default, the picklist field includes the values Pass, Fail, NA, and Issue. To help inspectors quickly create regulatory code violations, define the Fail value as a violation so that when an inspector selects it, Public Sector Solutions automatically creates a regulatory code violation record for the assessment indicator.

1. From Setup, in Object Manager, select **Inspection Assessment Indicator**.
2. Click **Fields & Relationships**, and then click **Assessment Question Status**.
3. In Assessment Question Status Picklist Values, click **Edit** for the Fail value.
4. Select **Violation**.
5. Save your changes.
6. If desired, change the labels of the other default values, add values, or deactivate values that you don’t need. For example, change Pass to Meets Standards.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)