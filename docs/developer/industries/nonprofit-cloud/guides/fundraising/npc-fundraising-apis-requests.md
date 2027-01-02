---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c76bf63217b1f87207607d51f510635fb181d65879d4e46b16169d0f39c996b2
title: Request Bodies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/npc-fundraising-apis-requests.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-apis-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e946f7b640ee73c1c625be69d11f08e88274363c996d034dd8319e6b3ee4a052
products:
  - Nonprofit
---

# Request Bodies

Learn more about the available Fundraising API request bodies.

- **[Address Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-address-detail.md)**

  Input representation of the donor's address details.

- **[Campaign Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-campaign-detail.md)**

  Input representation of the campaign that's associated with the gift transaction.

- **[Commitment Payment Updates Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-commitment-payment-updates-input.md)**

  Input representation of the details of the payment update to the fundraising commitments.

- **[Commitment Payment Updates Request Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-commitment-payment-updates-request.md)**

  Input representation of the details of the gift commitment and payment instrument.

- **[Create Commitment Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-create-commitment-input.md)**

  Input representation of the request to create commitments.

- **[Create Commitment Request Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-create-commitment-request.md)**

  Input representation of the request to create a recurring gift commitment. This request body accepts an array of commitment requests. However, for the API version 60.0, up to 100 commitments is supported per request.\<

- **[Create Gift Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-create-gift-input.md)**

  Input representation of the request to create gifts, including donor details, amount, and payment method.

- **[Create Gift Request Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-create-gift-request.md)**

  Input representation of the data required to create a new gift. This request body accepts both standard and custom fields for donor account and gift transaction. If a standard field does not appear in the request body, you can include it in the customFields section for the relevant object.

- **[Custom Field Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-custom-field-detail.md)**

  Input representation of the custom fields for the request to incorporate custom attributes into records.

- **[Designation Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-designation-detail.md)**

  Input representation of the designations that are associated with the request.

- **[Donor Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-donor-detail.md)**

  Input representation of the donor details that's associated with the gift transaction.

- **[Donor Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-donor-options-detail.md)**

  Input representation of the available donor processing options that includes targeted update logic for the donor-related components of the commitment transaction.

- **[Outreach Source Code Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-outreach-source-code-detail.md)**

  Input representation of the outreach source code that's associated with the request.

- **[Payment Instrument Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-payment-instrument-detail.md)**

  Input representation of the payment instrument used for the request.

- **[Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-processing-options-detail.md)**

  Input representation of the donor processing options and gift validation disablement.

- **[Transaction Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-transaction-detail.md)**

  Input representation of the transaction details.

- **[Transaction Payment Update Request Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-transaction-payment-update-request.md)**

  Input representation of the details of the gateway and processor metadata to update the transaction payment. If you include any other standard or custom fields in the request body beyond the specified properties, an error is shown.

- **[Transaction Payment Updates Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-transaction-payment-updates-input.md)**

  Input representation of the gateway and processor metadata to update the transaction payment. If you include any other standard or custom fields in the request body beyond the specified properties, an error is shown.

- **[Update Commitment Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/requests/connect-requests-update-commitment-input.md)**

  Input representation of the request to update a commitment.
