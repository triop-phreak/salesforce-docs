---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4a8b5e6b5759ea4405a588bfa79226d1b9c20b6ca781dd7cd9ce9a46373cead
title: Gain Insight into the Financial Impact of Claim Recoveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_gain_insight_into_the_financial_impact_of_claim_recoveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_gain_insight_into_the_financial_impact_of_claim_recoveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fa60ec909d24bca5f706ba50e392d760e6aa644f10acd233e57f490a7cce0d9
description: Give team members a quick view of pending and actual claim recoveries and how claim recoveries impact overall financial exposure. Along with claim recovery data, financial summaries provide clearer views of payments and reserves by using industry-standard categorizations of paid and pending amounts.
products:
  - Insurance
release: "264"
---
# Gain Insight into the Financial Impact of Claim Recoveries

Give team members a quick view of pending and actual claim recoveries and how claim recoveries impact overall financial exposure. Along with claim recovery data, financial summaries provide clearer views of payments and reserves by using industry-standard categorizations of paid and pending amounts.

**Where:** Available in Summer '22 and later releases.

**Why:** The simple, graphical format of the Financial Summary chart gives claims adjusters an easy way to monitor claim financials. The updated categorization of the data provides a more concise view of paid and pending amounts across losses and expenses. Adding claim recoveries to the chart completes the picture by showing pending and accepted recoveries and their impact on financial exposure.

**How:** The Financial Summary chart shows Pursued Recoveries and Accepted Recoveries for customers who use the Claim Recovery object. New chart settings control how estimated and actual recovery amounts impact the overall financial exposure calculation.

To configure Financial Summary chart settings, use Lightning App Builder. On the Claim Record Page, set up the Vlocity Claim Items Chart to show pursued recovery amounts, accepted recovery amounts, or both.

![Claim page in Lightning App Builder with Vlocity Claim Items Chart settings highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_financialsummary_recoverysettings.png)

## See Also

- [Track Claim Recoveries](https://help.salesforce.com/s/articleView?id=ind.insurance_track_claim_recoveries_620011.htm&release=264.0.0&type=5 "Gain insight into claim recoveries and how pending and actual recoveries impact overall financial exposure. Maintain a complete history of each step of the recovery effort as team members pursue, accept, and seek additional recovery amounts.")
- [Claim Coverages and Claim Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverages_and_claim_financials_620494.htm&release=264.0.0&type=5 "Claims adjusters have quick access to tools that take a claim through processing to its resolution.")