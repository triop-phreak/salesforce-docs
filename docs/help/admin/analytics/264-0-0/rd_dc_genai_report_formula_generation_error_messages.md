---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72ab143d266e50183dd5e1a962fb73c4f85ccbc3875d040ab061ab5cd10780ab
title: Einstein Report Formula Generation Error Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_genai_report_formula_generation_error_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_error_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 824bf18d80575b60a126533fcbcf6e01e823197a7dfbad0ca9336f6aee90e133
description: If Einstein’s response doesn’t meet your expectations, you can generate another response by entering a new request. On the other hand, if your request doesn’t provide the information needed, Einstein lets you know. Either way, just try again, phrasing your request differently.
products:
  - Cross Cloud
release: "264"
---
# Einstein Report Formula Generation Error Messages

If Einstein’s response doesn’t meet your expectations, you can generate another response by entering a new request. On the other hand, if your request doesn’t provide the information needed, Einstein lets you know. Either way, just try again, phrasing your request differently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <strong>Einstein 1 Sales Edition</strong> and <strong>Einstein 1 Service Edition</strong>.</td></tr></tbody></table>

If the description in your request to Einstein doesn’t provide enough information or the relevant information needed for the context, Einstein provides an error message.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15627e82">Common Error Messages</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15627e85">Problem and Solution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">I couldn't find the field and function combination that matches your request.
              Try describing the calculation using different words.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Einstein couldn’t match your words with fields or functions needed to build a
                formula. </p>
              <p style="margin-bottom:0;">To review what’s available, click the Fields and Functions tabs inside
                the formula builder. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">It looks like you want to apply the [X] function to the [Y] field, but that's a
              [Z type] field. Try your request again, but use different words to describe the
              field and function combination.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>The function that Einstein identified from your request isn’t supported with
                the type of data in the field. For example, Einstein can’t apply the MAX function to
                a text field. </p>
              <p style="margin-bottom:0;">Adjust the wording in your request so that Einstein can identify
                the fields and functions appropriate for your formula.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">I couldn't generate a formula. Try describing the calculation using different
              words.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Your request didn’t provide enough information for Einstein to map your words
                to available fields and functions. </p>
              <p style="margin-bottom:0;">Be sure to describe an operation or function
                that uses fields in the report’s objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">I can't complete your request because you reached the character limit. Shorten
              your request and try again.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Einstein has a limit on the size of the request for report formula generation.
              </p>
              <p style="margin-bottom:0;">Try another request with fewer words.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">I couldn’t understand your request. Describe a calculation related to the
              report.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Your request is unrelated to formula generation. </p>
              <p style="margin-bottom:0;">Be sure to describe an
                operation or function that uses fields in the report’s objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">Something went wrong. Change your request and try again.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Einstein couldn’t generate a formula for an unspecified reason. </p>
              <p style="margin-bottom:0;">Try
                rephrasing your request.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Error Messages" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e82 ">Something went wrong. Try again.</td>

            <td data-label="Problem and Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d15627e85 ">
              <p>Something unexpected happened during the formula generation process. </p>
              <p style="margin-bottom:0;">You can
                try the same words again, but most likely, rephrasing your request is
                best.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Einstein Report Formula Generation Considerations and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_considerations.htm&release=264.0.0&type=5 "Before working with Einstein Report Formula Generation, understand the considerations and limitations.")
- [Guidelines for Requesting Row-Level Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_row_level_tips.htm&release=264.0.0&type=5 "A row-level formula evaluates each record in a report, with the results of the formula shown in each report row. Learn more about row-level formulas to help you request useful formulas from Einstein Report Formula Generation.")
- [Guidelines for Requesting Summary Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_summary_tips.htm&release=264.0.0&type=5 "A summary formula evaluates a report's group subtotals and grand totals, with the results of the formula shown in summary rows. Learn more about summary formulas to help you request useful formulas from Einstein Report Formula Generation.")