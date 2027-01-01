---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f745fb8f5a83efaf4d89e8fa3368f0b958c806f17c00f313cc0646bedf9b5637
title: Get Started with Einstein Report Formula Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_genai_report_formula_generation_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f167ac60eb50af96062084a562949f9536cc69c707b930258ab69266e546ad
description: Create row-level and summary columns in Data 360 reports.
products:
  - Cross Cloud
release: "264"
---
# Get Started with Einstein Report Formula Generation

Create row-level and summary columns in Data 360 reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <strong>Einstein 1 Sales Edition</strong> and <strong>Einstein 1 Service Edition</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52850e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52850e82 ">To use Einstein Report Formula Generation: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52850e82 ">
              <p>Prompt Template User permission set</p>
              <p>or</p>
              <p style="margin-bottom:0;">Prompt Template Manager
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If you haven’t enabled Einstein, follow [these](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) steps.

1. Create a Data 360 report, or select **Edit** on a Data 360 report.
2. Open the formula builder window by selecting **Create Formula** in the Fields panel, or selecting **Add Summary Formula** or **Add Row-Level Formula** in the Columns menu.
    
    ![Data 360 report with Create Formula under Fields, plus Add Summary Formula and Add Row-Level Formula in Columns menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_gen_ai_report_formula_generation.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note A summary formula requires at least one group.
3. In the formula builder window, select the **Einstein** tab.
4. In the Einstein panel text field, describe the formula you want in simple terms in your natural language. Be as specific as you can about the details of the formula. Name the fields and functions, if possible, and define your concepts. See [Guidelines for Requesting Row-Level Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_row_level_tips.htm&release=264.0.0&type=5 "A row-level formula evaluates each record in a report, with the results of the formula shown in each report row. Learn more about row-level formulas to help you request useful formulas from Einstein Report Formula Generation.") or [Guidelines for Requesting Summary Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_summary_tips.htm&release=264.0.0&type=5 "A summary formula evaluates a report's group subtotals and grand totals, with the results of the formula shown in summary rows. Learn more about summary formulas to help you request useful formulas from Einstein Report Formula Generation.").
    
    ![Formula builder with Einstein panel and request for a formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_genai_report_formula_generation_request.png)
5. Pass your request to Einstein by pressing Enter or clicking the send arrow.
6. After Einstein responds with a formula, take a moment to evaluate it. Is Einstein’s description of the formula in line with your request? Does the formula call the fields you were expecting, and are the functions appropriate to achieve what you want? If the formula isn’t what you want, you can start over. Einstein isn’t conversational, and follow-up questions aren’t supported. You must enter a new request.
7. If the formula looks good, click **Insert Formula**. Einstein also adds the Column Name, Description, and Formula Output Type into the builder fields.
    
    ![Formula builder with Einstein response formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_genai_report_formula_generation_response.png)
8. Click **Validate**.
9. After checking the information that Einstein inserted, click **Apply**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)
    
    Important Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

Feedback can help us improve and it’s greatly appreciated. Access the thumbs up and thumbs down icons by hovering on Einstein’s response.

![Edit Formula window with Einstein panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_reports_formula_generation_feedback.png)

#### See Also

- [Einstein Report Formula Generation Considerations and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_considerations.htm&release=264.0.0&type=5 "Before working with Einstein Report Formula Generation, understand the considerations and limitations.")
- [Guidelines for Requesting Row-Level Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_row_level_tips.htm&release=264.0.0&type=5 "A row-level formula evaluates each record in a report, with the results of the formula shown in each report row. Learn more about row-level formulas to help you request useful formulas from Einstein Report Formula Generation.")
- [Guidelines for Requesting Summary Formulas](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_summary_tips.htm&release=264.0.0&type=5 "A summary formula evaluates a report's group subtotals and grand totals, with the results of the formula shown in summary rows. Learn more about summary formulas to help you request useful formulas from Einstein Report Formula Generation.")
- [Einstein Report Formula Generation Error Messages](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_error_messages.htm&release=264.0.0&type=5 "If Einstein’s response doesn’t meet your expectations, you can generate another response by entering a new request. On the other hand, if your request doesn’t provide the information needed, Einstein lets you know. Either way, just try again, phrasing your request differently.")