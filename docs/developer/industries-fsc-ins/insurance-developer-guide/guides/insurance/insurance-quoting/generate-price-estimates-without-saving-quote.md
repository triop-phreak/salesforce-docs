---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd9f49153a61c7f1bb3c05a08b8a43e650d2d2ca60fd35e12991a5dbedf2558
title: Calculate Quote Price Without Creating a Formal Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/generate-price-estimates-without-saving-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/generate-price-estimates-without-saving-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc49b3dbb87b9846568ef788a51350defbf83f159c7701bcf769ee48e4c94f69
products:
  - Insurance
---

# Calculate Quote Price Without Creating a Formal Quote

This user journey applies when a customer wants to see an estimated quote price based on their requirements without having to save a formal quote.

Use the Quoting API if Quoting is managed within Salesforce. Use the Product Rating API when Quoting is not managed by Salesforce or when a third-party system handles the quoting process.

1.  Calculate the quote price by using one of these methods.


    -   **Quoting API**—Make a POST request on the [Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) Connect API. Set the `saveQuote` parameter to `false`.
    -   **Product Rating API**—Make a POST request on the [Insurance Product Rating](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_product_rating.htm) Connect API to generate a price-adjusted context based on user inputs without creating a formal quote.

