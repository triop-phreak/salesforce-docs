---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 348aacb483030fb4f1d91f6040749f7a4cb44462175c37026503bac9d2a2469c
title: AI in Tableau Usage
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 035e67755b524cb3f30e42813020e0188e918b18027b42748f953ef70479ce4f
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# AI in Tableau Usage

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Note**: Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage. Other services, such as Data 360 services, can still consume other types of credits. For more information, see [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) and [Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

AI in Tableau is powered by Einstein Generative AI. To take full advantage of generative AI in Tableau and to get access to the Einstein Trust Layer, there are several steps you’ll complete in both your Salesforce org and in your Tableau Cloud site.

During your Salesforce org setup, you can turn on Einstein data collection and Storage (also known as Audit Trail) to store your Einstein generative AI audit and feedback data in Data 360. This optional feature lets you track the usage of generative AI in your Tableau sites and Salesforce org. If you turn on this feature, it consumes Data 360 credits. The type and amount of credits consumed depends on the licence your organisation purchased.

## Data 360 credits

Credits for Data 360 are not directly consumed by using AI in Tableau features. Instead, these credits are consumed by the Einstein Trust Layer, which AI in Tableau is built on top of, through a generative AI audit data feature (also known as Audit Trail).

Audit Trail lets your information security teams monitor the Einstein Trust Layer features, including pattern-based data masking and toxicity detection. This feature uses Data 360 credits (allocated during the purchase of AI in Tableau), for ingestion, storage and processing AI usage data.

Audit trail helps maintain the safety and accuracy of the generated AI responses. It stores the prompt and response for every LLM API call along with other audit data for a maximum of 30 days in your Salesforce Data 360 instance. For more information about the types of data collected by the generative AI Audit and feedback feature, see [Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) in Salesforce Help.

Data Services credits are consumed when Audit trail ingests data during an LLM API call. 1 LLM API call ingests 24 rows of Audit Trail data into Data 360 and uses the Batch Data Pipeline usage type.

**Note**: Data 360 Credit consumption also comes from a pool of allotted credits. If you generate an Einstein Generative AI Audit and Feedback Data report, for example, it uses the Data Queries usage type and consumes Data 360 credits. If you have other Salesforce Cloud features that consume Data 360 credits, then this can also impact the available credits in your pool. For more information, see [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) and [Access Einstein Generative AI Audit and Feedback Data Reports and Dashboards](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) in Salesforce Help.

To estimate the number of Data 360 credits, see [Data Cloud Multipliers](https://www.salesforce.com/data/rates/multipliers/). For more information about usage types for audit and feedback, see [Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in Salesforce Help.

You can also use Tableau to query Data 360 and build visualisations about your AI audit and feedback data. For more information, see [View Credit Consumption](https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage_view.htm).

## Billing considerations for AI in Tableau

**Note**: If you’re looking for details about AI usage in Tableau Next, see [Billing Considerations for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) in the Salesforce Help Centre.

AI in Tableau uses the following consumption usage types. To help you keep track of your usage, you can use Digital Wallet, a free account management tool in Salesforce Data 360 that offers near real-time consumption data for enabled products.

You can see the total number of Data 360 credits consumed, as well as your remaining balance. You may also still see a balance for Einstein Requests in your Digital Wallet. However, Einstein Requests will no longer be consumed by AI in Tableau features effective October 2025.

Digital Wallet also offers pre-built dashboards showing the number of users, number of requests and other details. You can also connect to the Digital Wallet tables in Data 360 from Tableau and build visualisations for your consumption data. For more information, see [View Credit Consumption](https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Digital Wallet Card</b></td><td><b>Usage Type </b></td><td><b>Usage Type Description</b></td><td><b>Notes</b></td></tr><tr><td>Data Services</td><td>Batch Data Pipeline</td><td><p>Usage is calculated based on the number of rows batch data processed by Data 360 data streams across all connectors, with the exception of structured data ingested via the Internal Data Pipeline.</p><p>To learn more, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Billing Considerations for Audit and Feedback</a> in Salesforce Help.</p></td><td><p>Audit and feedback data are ingested into Data 360 data streams, and the usage is based on the amount of data ingested.</p><p>On average, each round trip to the large language model (LLM) and back results in 24 records being ingested into Data 360.</p><p>The volume of data ingested is the primary contributor to the consumption of credits among the three types of usage.</p></td></tr></tbody></table>

## Other articles in this section