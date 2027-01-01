---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5c197203330a4a1bb1b12dbc5e3d7ef394f54205f6731bb86812961f0d1519
title: Configure a Compliance Status to Automatically Create a Violation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_assessment_question_response_compliance_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_assessment_question_response_compliance_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5e8965afe2754694535a38e2618ae3100949aa2d6792859c1c84b5eb501deeb
description: If you’re using Dynamic Assessments to determine regulatory compliance, configure the Fail picklist value on the Compliance Status field to automatically create a regulatory code violation record.
products:
  - Public Sector
release: "264"
---
# Configure a Compliance Status to Automatically Create a Violation

If you’re using Dynamic Assessments to determine regulatory compliance, configure the Fail picklist value on the Compliance Status field to automatically create a regulatory code violation record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55944e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55944e63 ">To edit picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55944e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Assessment Question Response object stores the answers to assessment questions. It has a lookup relationship with regulatory code violations, and a Compliance Status field that indicates whether the response complies with the regulatory code that’s related to the question.

By default, Compliance Status includes the values Pass, Fail, NA, and Issue. To help inspectors and other users quickly create regulatory code violations, define the Fail value as a violation. When you create an omni assessment task for an assessment question, you can optionally add the Compliance Status field to it. That way, when an inspector or other user selects Fail for the assessment question, Public Sector automatically creates a regulatory code violation record.

1. From Setup, in Object Manager, select **Assessment Question Response**.
2. Click **Fields & Relationships**, and then click **Compliance Status**.
3. In Compliance Status Picklist Values, click **Edit** for the Fail value.
4. Select **Violation**.
5. Save your changes.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)
- [Prepare the Omni Assessment Task](https://help.salesforce.com/s/articleView?id=ind.psc_create_omni_assessment_task.htm&release=264.0.0&type=5 "Create an omni assessment task that includes your assessment questions. Then, build an Omniscript from the task and add conditional logic to sequence the questions.")