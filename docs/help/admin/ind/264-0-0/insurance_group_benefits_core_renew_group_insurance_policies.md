---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa03070a2d4549511219095d6351622c26cdeb7dd26a0ab25a944583919a2aa9
title: Renew Group Insurance Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_renew_group_insurance_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renew_group_insurance_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f6bbdc24b6722bd014968b40fa2ce567d0e0d2c339b540a7ef97b38752dcb96
description: Create member policies in bulk for the plans selected on a renewal census.
products:
  - Insurance
release: "264"
---
# Renew Group Insurance Policies

Create member policies in bulk for the plans selected on a renewal census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The renewed contract exists.
- A group census is linked to the renewed contract.
- The census Type is Renewal.
- The member and plan selections are complete.
- The renewal cost impact is reviewed.

After the renewed contract and renewal census are complete and the cost impact is reviewed, create the member policies for the upcoming contract term.

1. Open the renewal census.
2. Review the members and plan selections for the new term.
3. Select **Renew Policies**.
4. Wait for the notification that confirms that renewal is complete.
5. If errors are reported, download the error CSV.
6. Correct the affected census data.
7. Reprocess the renewal.

The renewal operation runs asynchronously and creates member policies under the renewed contract.