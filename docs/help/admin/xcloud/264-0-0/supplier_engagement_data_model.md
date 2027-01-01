---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5c29d42003bffd1f8fbe1caaca5bfada6b17dfadb8451ba7fa4f3154adec5c6
title: Supplier Engagement Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f19f26ee7548ba0f60d67e0fa47c67610cc4e481e4caa4c601c9a9ee2ac4250
description: Review the fields relevant to Supplier Engagement before you set up or customize the feature.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Supplier Engagement Data Model

Review the fields relevant to Supplier Engagement before you set up or customize the feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

## Supplier

   
| Field Label | API Name | Data Type | Description |
| --- | --- | --- | --- |
| Goal | Goal | Picklist | The type of goal set for the supplier: Cost, Emissions Reduction, Quality, Risk, or Other. |
| Goal Details | GoalDetails | Text | Additional descriptive context for the goal. |
| Cost Unit | CostUnit | Picklist | The currency used when Goal is Cost. |
| Emissions Reduction Unit | EmissionsReductionUnit | Picklist | The unit used when Goal is Emissions Reduction, for example tCO2e. |
| Quality Unit | QualityUnit | Picklist | The unit used when Goal is Quality, for example ppm. |
| Website | Website | URL | The URL of the supplier's website. |
| Region | Region | Text | The region where the supplier's headquarters is located. |
| Climate Action Score | ClimateActionScore | Number | A sustainability score assigned to the supplier by Ditch Carbon, a third-party sustainability data provider. |
| Industry Score Percentile | IndustryScorePercentile | Number | The supplier's percentile ranking within its industry, based on its sustainability score. |
| Score Rank | ScoreRank | Picklist | The supplier's rank among all tracked suppliers, based on its sustainability score: Very High, High, Medium, Low, or Very Low. |
| Score Industry Rank | ScoreIndustryRank | Picklist | The supplier's rank among suppliers in its industry, based on its sustainability score: Very High, High, Medium, Low, or Very Low. |
| Score Region Rank | ScoreRegionRank | Picklist | The supplier's rank among suppliers in its region, based on its sustainability score: Very High, High, Medium, Low, or Very Low. |
| Environmental Reports Status | EnvrReportsStatus | Picklist | Whether a sustainability report is available for the supplier: Found or Not Found. |
| Industry Mapping Confidence Level | IdstMapConfidenceLevel | Number | The confidence level that the supplier is mapped to the correct industry classification. |
| Industry Name | IndustryName | Text | The industry that the supplier belongs to. |
| Industry Average Climate Action Score | IdstAvgClimateActnScore | Number | The average sustainability score for all suppliers classified under the supplier's industry. |

Salesforce validates that only the unit field matching the selected Goal contains a value; the other unit fields must be empty. New Supplier fields aren't added to the page layout automatically. Add them to your page layout after setup. Climate Action Score, Industry Score Percentile, Score Rank, Score Industry Rank, and Score Region Rank are populated through Salesforce's integration with Ditch Carbon, a third-party sustainability data provider. This integration is delivered as custom code rather than as part of the packaged Supplier Engagement feature; contact your Salesforce account team to have it implemented. A managed-package version of this integration is planned for a future release.

## Sustainability Scorecard

  
| Field Label | Data Type | Description |
| --- | --- | --- |
| Status | Picklist | Tracks scorecard progress through its full lifecycle: New, Supplier Details Awaited, Supplier Response Received, Supplier Needs Support, Validated, Supplier Declined to Report, and Complete. |
| Assurance Level | Picklist | The level of third-party assurance obtained for the supplier's reported emissions. |
| Assurance Provider | Text | The organization that provided emissions assurance. |
| Scope 1 / Scope 2 / Scope 3 Emissions Assurance Level | Text | Assurance level for the supplier's Scope 1, Scope 2, and Scope 3 emissions, respectively. |
| Has SBTi Long-Term / Near-Term / Net Zero Target | Checkbox | Indicates the supplier has committed to the corresponding Science Based Targets initiative (SBTi) target. |
| Science-Based Target Status | Picklist | The supplier's overall progress toward a science-based target commitment. |
| Supplier Expense | Currency | The buying organization's spend with the supplier. |
| Industry Benchmark Score | Number | A sustainability score benchmarked against industry peers. |
| Revenue Currency | Picklist | The currency used for the supplier's reported revenue. |
| SBTi Long-Term / Near-Term Target Status | Picklist | The status of the supplier's long-term and near-term Science Based Targets initiative (SBTi) commitments, respectively: Defined Only for Scope 1 and 2, Defined for Scope 1, 2, and 3, or Not Defined. |
| SBTi Long-Term / Near-Term / Net Zero Target Year | Picklist | The year by which the supplier's long-term, near-term, or net-zero Science Based Targets initiative (SBTi) commitment must be achieved, respectively. |
| SBTi Target Detail | Text Area | Additional details about the supplier's Science Based Targets initiative (SBTi) commitments. |

New Sustainability Scorecard fields aren't added to the page layout automatically. Add them to your page layout after setup.

## Program and Program Initiative

  
| Object | Field Label | Description |
| --- | --- | --- |
| Program | Category | Classifies the program: Environmental, Social, and Governance; Cost; Quality; Emission Reduction; Risk Reduction; Other. |
| Program Initiative | Type | Classifies the initiative within a program: Environmental, Social, Governance, Cost, Quality, Emission Reduction, Risk Reduction, or Other. Unlike Program Category, Environmental, Social, and Governance are listed as three separate values here rather than a combined ESG value. |

The tables above cover the full set of Supplier and Sustainability Scorecard fields introduced for this feature across the Summer '26 (262) and current (264) releases, plus the Program and Program Initiative picklist values extended in 264.