---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81677af76954a0bf41fb8d23798b23d3b931006680368ccbe42099bc00d59b42
title: Digital Commerce Lightning Web Component Artifacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-digital-commerce-lightning-web-component-artifacts.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commerce-lightning-web-component-artifacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8814639379631ef8f81992db6b9b987103ab206e8fc61950d7eb78b505aa05
products:
  - Industry Solutions
---
# Digital Commerce Lightning Web Component Artifacts

You can use the Digital Commerce Lightning Web Components as a guide to creating your own digital commerce application. The artifacts include a Digital Commerce Guided Process that allows users to browse, configure, and add offers to a basket, and then begin a checkout process.

Both the explore and checkout processes are built using Digital Commerce Lightning Web Components (LWC), which allow customers to browse and configure products as well as convert their baskets to a Salesforce Order by providing the ability to log in to CRM as an identified user (Account), optionally call a payment gateway system, and submit their order. Customer Service Agents can see the items in a customer's cart based on the order ID.

The information on this page describes how to download and install the Digital Commerce Lightning Web Component artifacts.

**note:** The dcCheckoutPayment component in the sample app contains a link to the Braintree payment service provider. The link is for demonstration purposes only; you must replace the link with your own Braintree link or other payment gateway.

Depending on your requirements, you can download the modules best suited to your particular needs. The following sections describe the choices.

## Digital Commerce Lightning Web Components only

If you need the Digital Commerce Lightning Web Components only (without OmniScript support), follow this link:

[Explore and Checkout Using Digital Commerce LWC](https://github.com/Salesforce-Industries-Process-Library/Industries-CPQ/tree/samples)

- Installation guide, which provides instructions for deploying each of the artifacts and how to download and use the NDS file.

- A zip file containing HTML and meta.xml files of corresponding DC LWC's in the managed package.

- A datapack file containing the VIP for the checkout process

- A DX file containing data to be imported into your org to run the sample DC LWC Application.

## Digital Commerce Lightning Web Components With OmniScript support

If you need the Digital Commerce Lightning Web Components with OmniScript support, follow this link:

[Explore and Checkout Using Digital Commerce LWC OmniScript](https://github.com/Salesforce-Industries-Process-Library/Industries-CPQ/tree/samples/LWC%20Omniscript%20%2B%20DC%20LWC)

- Installation guide, which provides instructions for deploying each of the artifacts and how to download and use the NDS file.

- A zip file containing HTML and meta.xml files of corresponding DC LWC's in the managed package.

- A datapack file containing sample Omniscript that embeds DC LWC to implement the purchase flow.

- A DX file containing data to be imported into your org to run Sample the OmniScript that embeds DC LWC to implement the purchase flow.

## Digital Commerce Web Components and SDK for Off-Platform Use

If you need the Digital Commerce Lightning Web Components with OmniScript support, follow this link:

[Explore and Checkout for Off-Platform Use](https://github.com/Salesforce-Industries-Process-Library/Industries-CPQ/tree/samples/DC%20WC%20%2B%20DC%20SDK%20for%20Off-Platform%20Usage)

- Installation guide, which provides instructions for how to deploy each of the artifacts, how to download and use NDS, instructions for how to download DC WC and DC SDK using NPM (without a password).

- A zip file containing the reference application that showcases how DC WC can be customized.

- A datapack file containing the VIP for the checkout process.

- A DX file containing data to be imported into your org to run the sample DC WC application.
