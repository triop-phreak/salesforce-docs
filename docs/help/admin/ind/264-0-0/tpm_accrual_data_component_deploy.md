---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f33894407d79b1db25611bc5bdedeaacc0a7066e17fb412c48d9b959bd99e1
title: Deployed Accrual Data Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_data_component_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_component_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe844b80af3fcec1fd5c13045ecd1783261190bb86f4a591b9e42b6861c26d4d
description: Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.
products:
  - Consumer Goods
release: "264"
---
# Deployed Accrual Data Components

Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.

Check the Deployment History tab against these components to confirm that your setup is complete.

## Deployed Data Components for Accrual Engine

Data lake objects:

- accrualinput\_stage
- accrualtier
- accrualrulemeta
- accrualinputanchor
- accrualclaimanchor
- accrualperiod
- accrualinput\_ingest
- accrualrule\_stage
- accrualoutput\_stage
- accrualclaimmeta
- accrualclaim\_ingest
- accrualinput
- accrualoutput
- accrualrule
- accrualtier\_ingest
- accrualclaim
- accrualinputmeta
- accrualrule\_ingest
- accrualoutputmeta
- accrualtier\_stage
- accrualinput\_day\_ingest

Data transformations:

- ACCRUAL\_RULE\_PROCESSING
- ACCRUAL\_DELTA\_CALCULATION

## Deployed Data Components for TPM Accruals Data Kit

Data streams:

- Tactic\_Fund\_\_c\_Home
- Tactic\_Template\_\_c\_Home
- Promotion\_\_c\_Home
- Payment\_\_c\_Home
- Tactic\_\_c\_Home
- Sales\_Organization\_\_c\_Home
- Fund\_Template\_\_c\_Home
- Payment\_Template\_\_c\_Home
- Fund\_\_c\_Home
- Product2\_Home
- Account\_Home
- paymentTacticKpiKeys
- promotionKpiKeys
- promotionKpiStg
- dailyRealKpiStg
- dailyRealKpiKeys
- paymentTacticKpiStg
- tpm-accrualrule\_ingest
- tpm-accrualrefdate\_ingest

Data lake objects:

- accrualoutput\_decorated
- Promotion Tactic Accrual
- Promotion Tactic Fund Accrual

Data transformations:

- TPM\_ACCRUAL\_CONFIGURATION\_GENERATION
- TPM\_ACCRUAL\_OUTPUT\_DECORATION
- TPM\_CALCULATE\_TACTIC\_FUND\_LIABILITY\_USING\_ACCURALS
- TPM\_DATA\_TO\_ACCRUAL\_INPUT