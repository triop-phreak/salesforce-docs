---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c9793157685acc4062130b792fd32df4330d0ff6df6ac1b21c14f72e4e0b7e3
title: Einstein Report Formula Generation Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_genai_report_formula_generation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e9892dc061744af82cc026752096aba7852f60f42eb16b9dbb077b1b9f2818d
description: Before working with Einstein Report Formula Generation, understand the considerations and limitations.
products:
  - Cross Cloud
release: "264"
---
# Einstein Report Formula Generation Considerations and Limitations

Before working with Einstein Report Formula Generation, understand the considerations and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <strong>Einstein 1 Sales Edition</strong> and <strong>Einstein 1 Service Edition</strong>.</td></tr></tbody></table>

- Generative AI can produce inaccurate or harmful responses. Always review the output for accuracy and safety. You assume responsibility for how Einstein’s responses are applied to your company.
- Einstein Report Formula Generation isn’t conversational, and follow-up questions aren’t supported. If Einstein’s response isn’t what you want, try again by rephrasing your request.
- Your requests and Einstein’s responses in the Einstein panel aren’t retained. When you close the formula builder, the requests and responses aren’t saved.
- When editing a formula, if you click **Apply**, the new formula overwrites the old one.
- Einstein generative AI uses a Large Language Model (LLM) to generate the text and formulas upon your request. Sometimes, the LLM response isn’t what you expect. If this happens, you can generate another response by starting over.
- Report Formula Creation uses your data to add context and customization to your request. The Report Formula Generation feature references the data behind the report you’re building. Your data stays inside Salesforce and isn’t shared with the LLM. Your data is used only to generate relevant outputs, and it trains only models that are hosted by Salesforce. No public data is used.
- The formulas suggested by Einstein are subject to the limitations of reports. For a complete list of limitations, see these pages.
    - [Get the Most Out of Row-Level Formulas: Tips, Limits, and Limitations](https://help.salesforce.com/s/articleView?id=analytics.reports_formulas_row_level_limits.htm&language=en_US).
    - [Get the Most Out of Summary Formulas: Tips, Limits, and Limitations](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_tips.htm&language=en_US) and [Summary Formulas with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_joined_reports.htm&language=en_US).
    - [Data 360 Reports and Dashboards: Limits and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_limits.htm&language=en_US).

#### See Also

- [Einstein Generative AI and Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)