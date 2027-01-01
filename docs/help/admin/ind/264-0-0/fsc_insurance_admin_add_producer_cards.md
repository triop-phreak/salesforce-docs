---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d89f0bb931709cc52c7ac9c35874097b17e02fe5429c7b1a7acbeeddc35d45
title: Provide Easy Access to Producer Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_add_producer_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_add_producer_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c9eadf21702083cd07f4ee708c00186ff9f9954c7b30292c77e428fa616eee5
description: Your sales managers can easily view key information about their producers from multiple objects, without going through multiple related lists.
products:
  - Financial Services
release: "264"
---
# Provide Easy Access to Producer Information

Your sales managers can easily view key information about their producers from multiple objects, without going through multiple related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On the account or contact record page, from Setup, select **Edit Page**.
2. Drag the Relationship Card component to the page.
3. Click anywhere on the component to select it.
4. In the Properties pane, under Card Types, click **Select**.
5. Select **Producer Account Configuration** or **Producer Contact Configuration**, depending on the record page you are on.
6. Save your changes.

On a distributor’s record page (Account), sales managers see one card for each producer working with that distributor. On a producer’s record page (Contact), they see one card for the producer.

![Producer Cards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_producer_cards.png)

This table lists the labels on a producer card and their source fields.

  
| Label | Description | Source Field |
| --- | --- | --- |
| Title | Title of the producer, such as Agent. | Contact.Title |
| Email | Producer’s email address. | Contact.Email |
| Producer ID | A unique identifier for the producer. | Producer.Name |
| Producer Type | Type of the producer, such as Partner Agent, Captive Agent, or Independent Agent. | Producer.Type |
| License Class | The class that the distributor’s license belongs to, such as Insurance Producer, Managing General Agent, or Public Adjuster. | BusinessLicense.LicenseClass |
| Licensed LOA | The line of authority (LOA) that the producer has a license for. A producer can have licenses for multiple LOAs, such as Property, Casualty, and Health. | BusinessLicense.LineOfAuthority |
| Authorized LOA | The line of authority for which the insurance company has authorized the producer to act as its agent. | BusinessLicense.LineOfAuthority WHERE LineOfAuthority IS IN DistributorAuthorization |