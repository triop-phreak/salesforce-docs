---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f9fce50d0dc69d37437ad6c3c7dc66ed933c7e5060c9991c7a52531eb471258
title: Customizing Real Time Reporting (RTR) with APEX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-custom-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-custom-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1a7270366ad681338781981f3e74413c8b11123ace9e86c47feb7b69e491027
products:
  - Consumer Goods
---

# Customizing Real Time Reporting (RTR) with APEX

You can create a fund report with custom APEX data sources to integrate KPI values that are obtained from other sources such as a Salesforce attribute. You can also create reports with custom APEX filters, along with the standard filters.

Although requirements vary across clients and markets, these general requirements apply for different processes:

-   **Strategic Planning:** Provides flexible views on business metrics (profit, profit margin, ROI, costs, revenue, and so on) on either a regional or national level (across many or all key accounts) to drive future recommendations for target volumes, target revenues, marketing initiatives, brand initiatives, and pricing.
-   **Fund Management:** Provides you with a hollistic view of the budgeting not only within but also across funds prior to, during, and after a financial year, so that you can control the financials on both an overall and granular level.
-   **Account Planning:** Provides you with flexible views on a single account to monitor business development within the full P&L (Profit and Loss) for the relevant brands and categories and on a detailed plan product level.
-   **Promotion Planning:** Provides overviews on key promotion metrics (profit, profit margin, ROI, costs, revenue, etc.) for a single account and time frame on both summary and detailed levels to conduct pre-event and post-event analysis.
-   **Promotion Execution:** Tracks claims against promotions or tactics in promotion-based reports and fund reporting to be always aware of missing claim information and outstanding deductions.
-   **Post-Event Analysis:** Evaluates the success of single promotional events, brand and marketing initiatives across accounts, and the overall success rate on account-related contracts and their impact on single accounts.

Real Time Reporting supports these requirements by providing a technical foundation to retrieve the important business metrics and allowing flexible configurations to design reports according to client requirements.

Example:

During an iterative planning processes, John—the Key Account Manager (KAM), identifies gaps in promotion planning and makes the relevant changes. Real Time Reporting (RTR) helps him to view the impact on his account directly after releasing the changes, allowing him to create a more fruitful Account Plan for his retail partner. The immediate effect of changes that reflect in the report helps him to act instantly and adapt promotion planning on the fly. With RTR, John can view the impact on a summary level by either brand or category and on a detailed plan product level.

These are the five key functional benefits of RTR:

-   Supports the full TPM closed loop with real-time insights to drive the decision-making process.
-   Provides a consistent user experience for CG Cloud TPM users.
-   Builds the trust of users because the numbers that are shown in RTR and other application areas (for example, P&L sheets) are consistent.
-   Supports the export of data in MS-Excel format for all reports that allow users to work further on exported data.
-   Allows you to define user-specific views so that users can switch between reports instantly.

