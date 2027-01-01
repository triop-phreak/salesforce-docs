---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98bb5d48da0769e095e7066eab99de323a37641427b63b3d8aeff0cc31a6e6d
title: Embed Analytics for Insurance Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_insurance_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_insurance_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d10faf20069c21e74672e31a2b9dcc9f881fac1137a6353d68940c5024ea2d0
description: Analytics for Insurance includes dashboards intended for embedding and access in Lightning Experience pages.
products:
  - Financial Services
release: "264"
---
# Embed Analytics for Insurance Dashboards in Lightning Pages

Analytics for Insurance includes dashboards intended for embedding and access in Lightning Experience pages.

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US) in Salesforce Help. Here are examples using dashboards from the Analytics for Insurance app, including the code for the filter attribute set in Step 4 of [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US).

Book of Business. Embed in Account or Contact record page layouts. Set the Filter attribute with the following:

```
{"datasets": {"FinancialAccountTransaction": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}],"Insurance_Policies": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}],"Claims": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}]}}
```

Customer: Embed in an Account record page layout. Set the Filter attribute with the following:

```
{"datasets": {"Insurance_Policies": [{"fields": ["PolicyOwner.Id"],"filter": {"operator": "in","values": ["$Id"]}}]}}
```

Distributor Book of Business. Intended for access through your sales manager home page, but can be embedded anywhere you want to show data insights. No filter required.

Distributor Sales Performance. Embed in Account or Contact record page layouts. Set the Filter attribute with the following:

```
{"datasets": {"FinancialAccountTransaction": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}],"Insurance_Policies": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}],"Claims": [{"fields": ["Producer.Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}],"AllActivities1": [{"fields": ["Account.Id"],"filter": {"operator": "in","values": ["$Id"]}}]}}
```

Key Distributors. Intended for access through your sales manager home page, but can be embedded anywhere you want to show data insights. No filter required

Lead. Embed in a Lead record page layout. Set the Filter attribute with the following:

```
{"datasets": {"AllLeads": [{"fields": ["Id"],"filter": {"operator": "in","values": ["$Id"]}}]}}
```

Opportunity. Embed in an Opportunity record page layout. Set the Filter attribute with the following:

```
{"datasets": {"Opportunity": [{"fields": ["Id"],"filter": {"operator": "in","values": ["$Id"]}}]}}
```

Likelihood to Renew Policy. Embed in an Account page layout. Set the Filter attribute with the following:

```
{"datasets":{"ED_LikelihoodToRenewPolicy":[{"fields":["NameInsuredId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

Household. Embed in an Account page layout. Set the Filter attribute with the following:

```
{"datasets":{"Account_Financials":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```