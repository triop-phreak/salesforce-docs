---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8e40a704c073b628d433eea9c1cc9bb66e64dd9005bdcac99b0674564e4ba5d
title: Explore in Tableau API Overview
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/explore-tableau/index.md
canonical_url: https://help.tableau.com/current/api/explore-tableau/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: ce772b04b30e4bd0bd1daf5a74975c147261e207a7d6527a4e90ab65ce8b6a80
description: Documentation for the Explore in Tableau API
---
# Explore in Tableau API Overview

  

The _Explore in Tableau_ API allows Tableau partners to provide seamless, integrated experiences between their platforms or applications and their customer’s Tableau Cloud site. The API accepts an externally-defined data source and returns a URL for users to initiate a web authoring session. Leveraging this API, partners can help users reduce time to value by streamlining the experience of analyzing their data.

For example: You’re a cloud data provider, and your customers want to streamline their ability to analyze their data in Tableau. You can use the _Explore in Tableau_ API to create a button in your database application that launches Tableau-powered analytics for objects in the customer’s data catalog.

The _Explore in Tableau_ API is only available to Tableau partners, and is currently only available in Tableau Cloud. If you’re a partner who is interested in starting the on-boarding process for this feature, talk to your partner manager. For more information on becoming a Tableau partner, see [Tableau Partners](https://www.tableau.com/partners).

Once you have arranged access to the _Explore in Tableau_ API with your partner manager, you will receive an API key, a data provider string, and a rate limit threshold. Knowing the rate limit threshold is not required to use the API, but you should be aware of rate limitations for accurate troubleshooting.

## Overview

The _Explore in Tableau_ API is a single REST API method that accepts a base64 URL encoded Tableau Data Source (TDS) file in the request body. It returns a Tableau Cloud web authoring URL. Authorization is accomplished using an API key and a JSON Web Token (JWT). No customer data or content is transmitted during the API conversation except for TDS metadata (table and column names, etc.). Furthermore, the partner doesn’t need to know or have control of Tableau Cloud site or authorization information.

An end-to-end transaction using the _Explore in Tableau_ API is diagrammed below.

![Explore in Tableau process transaction diagram](/tableau/current/en-us/api/explore-tableau/en-us/assets/transaction-diagram.png)

1. The client triggers the data provider app (via click, for example) to explore data in Tableau.
2. The data provider calls the _Explore in Tableau_ API, uploading a custom TDS.
3. The API responds to the data provider with a URL.
4. The data provider directs the client to the URL.
5. The client launches a web authoring session using the TDS uploaded by the data provider.

## Prerequisites

- An understanding of JWTs and how to generate them. See [Examples](https://help.tableau.com/current/api/explore-tableau/en-us/docs/examples.html).
- The ability to generate a TDS using XML.
- Your assigned API key. Store your API key securely and avoid hardcoding it in your scripts.
- Your assigned data provider string.
- A Tableau Cloud connector exists for the data in question.
- Awareness of any data residency requirements.