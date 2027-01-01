---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cdc518b551a23532062c0d8f97058bcc45e32bb1d27689ba5164078ae8bd094
title: Fiscalization Requirements for Germany
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_requirements_for_germany.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_germany.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf90c0310734e865d7dbaa76874280623f45b7c107bbf8f4f0cf149710af3cf0
description: Point of Sale integrates with EFSTA to adhere to German fiscal regulations, providing a digital interface for financial administration.
products:
  - Commerce
release: "264"
---
# Fiscalization Requirements for Germany

Point of Sale integrates with EFSTA to adhere to German fiscal regulations, providing a digital interface for financial administration.

## Overview of Country-Specific Fiscalization

Germany's fiscal policy is known as Kassensicherungsverordnung or KassenSichV, for short, which translates to Cash Security Ordinance.

## Fiscalization in Germany requires the following:

- All POS transactions must be signed by a Technical Security System (TSE), so they’re tamper-proof.
- Produce digital interface of the financial administration for cash register systems (DSFinV-K) files during the audit (Kassennachschau).
- Point of Sale integrates with EFSTA to adhere to all German Fiscal regulations.

## Reporting Requirements

EFSTA provides DSFinV-K export for fiscal reporting and auditing purposes. DSFinV-K extract is required if the merchant is audited. DSFinV-K export comprises of multiple XML exports providing all the data that is required by the Auditors.

Details related to DSFinV-K can be found [here](https://www.bzst.de/DE/Unternehmen/Aussenpruefungen/DigitaleSchnittstelleFinV/digitaleschnittstellefinv_node.html).

Effective January 1, 2025, German authorities have mandated additional reporting requirements for electronic cash register systems.

## Offline Behavior

Receipts can be printed in offline mode, but the transaction is only fiscalized after the POS system goes online. Therefore, receipts will indicate that the fiscal service was offline when the transaction was completed. After the POS system goes online, the data is synced with EFSTA to fiscalize the transaction.

Review the offline and online capabilities comparison [here](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_online_and_offline_capabilities.htm&release=264.0.0&type=5 "Quickly learn which fiscalization methods countries support in online and offline mode. Use this when configuring fiscalization in Point of Sale.").

## Third-Party Responsibilities (Point of Sale)

EFSTA is the primary third party responsible for ensuring that each transaction is sequential, signed, cataloged, and stored for the required fiscal data retention period. EFSTA also provides all the reports needed during an audit.

- **[Set Up and Configure Merchants - Germany](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_setup_and_configure_merchants_germany.htm&release=264.0.0&type=5)**  
    Merchants in Germany can configure fiscal settings in Point of Sale CMS to turn on fiscalization.
- **[Access to Reporting - Germany](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_access_to_reporting_germany.htm&release=264.0.0&type=5)**  
    Download the Point of Sale merchant’s store register data from the EFSTA portal to share with auditors.
- **[ELSTER Reporting Requirements](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_elster_german_reporting_requirements.htm&release=264.0.0&type=5)**  
    Merchants in Germany who use Point of Sale CMS must electronically report their systems to their relevant tax office by uploading an XML file to MyElster.