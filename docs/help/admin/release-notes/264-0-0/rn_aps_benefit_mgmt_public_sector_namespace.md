---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd02286273258b5b38151da1f07fda50d725bd71b24183b84cfeab73ea695bee
title: Public Sector Namespace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_public_sector_namespace.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_public_sector_namespace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7186eac22873f6b2c51d8caf28e85b4220c085588e5d5303deb292e1d10deee4
description: Determine eligibility, calculate benefit amounts, and manage application data directly from Apex using new classes in the PublicSectrSltn namespace. These classes mirror the ConnectApi.IntegratedEligibilityConnect Connect in Apex methods so you can build the integrated application experience in your own Apex logic.
products:
  - Cross Cloud
release: "264"
---
# Public Sector Namespace

Determine eligibility, calculate benefit amounts, and manage application data directly from Apex using new classes in the PublicSectrSltn namespace. These classes mirror the ConnectApi.IntegratedEligibilityConnect Connect in Apex methods so you can build the integrated application experience in your own Apex logic.

## New Classes

ManageApplicationDataService Class

Save, update, or delete the data a constituent enters in a benefit application by calling the `manageApplicationData` method. This method backs the integrated application and mirrors the `ConnectApi.IntegratedEligibilityConnect.manageApplicationData` Connect in Apex method.

BenefitsEligibilityService Class

Evaluate a constituent's benefit eligibility and calculate benefit amounts from Apex. This class implements the `Callable` interface and wraps the `ConnectApi.IntegratedEligibilityConnect.evaluateBenefits` and `ConnectApi.IntegratedEligibilityConnect.calculateBenefitAmounts` Connect in Apex methods.